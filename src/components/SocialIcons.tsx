import { Camera, Mic, MonitorPlay, Palette, PenTool, SlidersHorizontal } from 'lucide-react';
import type { SocMedTeam } from '../types';

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
    </svg>
  );
}

export function SocMedTeamIcon({ icon, className = 'w-5 h-5' }: { icon: SocMedTeam['icon']; className?: string }) {
  switch (icon) {
    case 'camera':
      return <Camera className={className} />;
    case 'pen':
      return <PenTool className={className} />;
    case 'monitor':
      return <MonitorPlay className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'mic':
      return <Mic className={className} />;
    case 'sliders':
      return <SlidersHorizontal className={className} />;
  }
}
