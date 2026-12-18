import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin, Navigation } from 'lucide-react';
import { CHURCH_MAP_QUERY } from '../data/seedData';
import { getGoogleMapsDirectionsUrl, getGoogleMapsSearchUrl } from '../utils/helpers';

interface ResolvedPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

const FALLBACK_QUERY = 'Baribag, Bibincahan, Sorsogon City, Philippines';
const API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('429')
  );
}

function InteractiveMapInner({ queryText }: { queryText: string }) {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [place, setPlace] = useState<ResolvedPlace | null>(null);
  const [searching, setSearching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedPlace | null> } | null>(null);

  const runSearch = useCallback(
    async (text: string): Promise<ResolvedPlace | null> => {
      if (!placesLib) return null;
      const queries = text === FALLBACK_QUERY ? [text] : [text, FALLBACK_QUERY];
      for (const q of queries) {
        const { places } = await placesLib.Place.searchByText({
          textQuery: q,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'PH',
        });
        const match = places?.[0];
        if (match?.location) {
          return {
            displayName: match.displayName || 'SBC CONVERGE',
            formattedAddress: match.formattedAddress || FALLBACK_QUERY,
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            googleMapsURI: match.googleMapsURI ?? undefined,
          };
        }
      }
      return null;
    },
    [placesLib]
  );

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === queryText) return;

    let cancelled = false;
    setSearching(true);
    setError(null);

    let promise: Promise<ResolvedPlace | null>;
    if (inFlightRef.current && inFlightRef.current.key === queryText) {
      promise = inFlightRef.current.promise;
    } else {
      promise = runSearch(queryText);
      inFlightRef.current = { key: queryText, promise };
    }

    promise
      .then((found) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = queryText;
        if (found) {
          setPlace(found);
        } else {
          setError('Exact map pin could not be resolved right now. Use the buttons below to open Google Maps.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = queryText;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load the interactive map right now. Use the buttons below to open Google Maps.');
      })
      .finally(() => {
        if (!cancelled) setSearching(false);
        if (inFlightRef.current?.key === queryText) {
          inFlightRef.current = null;
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, queryText, runSearch]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <MapUnavailableCard
        queryText={queryText}
        message="Google Maps could not be authenticated in this session. Open the church location directly in Google Maps below."
      />
    );
  }

  if (searching || !placesLib) {
    return (
      <div className="w-full h-[420px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0F1B33] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="w-6 h-6 animate-spin text-[#B8860B] dark:text-[#E7C25A]" />
        <p className="text-sm">Locating SBC CONVERGE on Google Maps…</p>
      </div>
    );
  }

  if (error || !place) {
    return <MapUnavailableCard queryText={queryText} message={error || 'Map preview unavailable.'} />;
  }

  const mapsUrl = place.googleMapsURI || getGoogleMapsSearchUrl(queryText);
  const directionsUrl = getGoogleMapsDirectionsUrl(queryText);

  return (
    <div className="space-y-4">
      <div className="w-full h-[420px] sm:h-[460px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <GoogleMap
          defaultCenter={place.location}
          defaultZoom={16}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={place.location}
            title={place.displayName}
            onClick={() => setInfoOpen(true)}
          >
            <Pin background="#0F1F3D" borderColor="#D4A42B" glyphColor="#E7C25A" scale={1.15} />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
              <div className="text-[#0F1F3D] pr-1">
                <p className="font-serif text-base font-bold leading-snug">SBC CONVERGE</p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {place.formattedAddress}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Directions
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}

function MapUnavailableCard({ queryText, message }: { queryText: string; message: string }) {
  return (
    <div className="w-full min-h-[340px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] p-8 flex flex-col items-center justify-center text-center">
      <div className="w-12 h-12 rounded-full bg-[#0F1F3D]/10 dark:bg-[#D4A42B]/15 text-[#0F1F3D] dark:text-[#E7C25A] flex items-center justify-center mb-4">
        <MapPin className="w-6 h-6" />
      </div>
      <h3 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
        SBC CONVERGE
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-md">{message}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={getGoogleMapsDirectionsUrl(queryText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          Directions
        </a>
        <a
          href={getGoogleMapsSearchUrl(queryText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}

export function ChurchMap({ queryText = CHURCH_MAP_QUERY }: { queryText?: string }) {
  if (!API_KEY) {
    return (
      <MapUnavailableCard
        queryText={queryText}
        message="Google Maps API key (VITE_GOOGLE_MAPS_API_KEY) is not configured yet. Use the links below to view SBC CONVERGE directly."
      />
    );
  }

  return (
    <APIProvider
      apiKey={API_KEY}
      language="en"
      region="PH"
      libraries={['places', 'marker']}
    >
      <InteractiveMapInner queryText={queryText} />
    </APIProvider>
  );
}
