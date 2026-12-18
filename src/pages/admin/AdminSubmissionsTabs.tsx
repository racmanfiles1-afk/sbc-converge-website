import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { Loader2, Lock, RefreshCw, Save, Trash2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { useChurchData } from '../../context/ChurchDataContext';
import { LIMITS } from '../../types';
import type { InterestStatus, MinistryInterest, PrayerRequest, PrayerStatus } from '../../types';
import { formatTimestamp } from '../../utils/helpers';

// ============================================================================
// PRAYER REQUESTS TAB (Strictly gated on isPastoralAdmin)
// ============================================================================

export function PrayerRequestsTab() {
  const { isPastoralAdmin, isSuperAdmin, showToast } = useChurchData();
  const [items, setItems] = useState<PrayerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadRequests = useCallback(async () => {
    if (!isPastoralAdmin) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'prayerRequests'), limit(150)));
      const rows: (PrayerRequest & { sortMs: number })[] = snap.docs.map((d) => {
        const data = d.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | undefined;
        return {
          id: d.id,
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          message: String(data.message || ''),
          status:
            data.status === 'received' || data.status === 'prayed' ? data.status : 'new',
          adminNotes: String(data.adminNotes || ''),
          emailNotified: Boolean(data.emailNotified),
          createdAt: formatTimestamp(data.createdAt),
          sortMs: typeof createdAtRaw?.toMillis === 'function' ? createdAtRaw.toMillis() : 0,
        };
      });
      rows.sort((a, b) => b.sortMs - a.sortMs);
      setItems(rows);
      const drafts: Record<string, string> = {};
      for (const r of rows) {
        drafts[r.id] = r.adminNotes;
      }
      setNotesDraft(drafts);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'prayerRequests');
      } catch {
        showToast('Could not load prayer requests.', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [isPastoralAdmin, showToast]);

  useEffect(() => {
    void loadRequests();
  }, [loadRequests]);

  if (!isPastoralAdmin) {
    return (
      <div className="max-w-xl bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-[#8A6408] dark:text-[#E7C25A] flex items-center justify-center mx-auto mb-4">
          <Lock className="w-5 h-5" />
        </div>
        <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
          Restricted Pastoral Access
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Prayer requests are strictly confidential and can only be viewed by accounts assigned the{' '}
          <span className="font-semibold">Pastor</span> or{' '}
          <span className="font-semibold">Super Admin</span> role.
        </p>
      </div>
    );
  }

  const updateItem = async (item: PrayerRequest, nextStatus: PrayerStatus, nextNotes: string) => {
    setSavingId(item.id);
    try {
      const cleanNotes = nextNotes.trim().slice(0, LIMITS.adminNotes);
      await updateDoc(doc(db, 'prayerRequests', item.id), {
        status: nextStatus,
        adminNotes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
      setItems((prev) =>
        prev.map((r) =>
          r.id === item.id ? { ...r, status: nextStatus, adminNotes: cleanNotes } : r
        )
      );
      showToast('Prayer request updated.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `prayerRequests/${item.id}`);
      } catch {
        showToast('Unable to update prayer request.', 'error');
      }
    } finally {
      setSavingId(null);
    }
  };

  const removeItem = async (id: string) => {
    if (!isSuperAdmin) return;
    try {
      await deleteDoc(doc(db, 'prayerRequests', id));
      setItems((prev) => prev.filter((r) => r.id !== id));
      showToast('Prayer request removed.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `prayerRequests/${id}`);
      } catch {
        showToast('Unable to delete prayer request.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0F1F3D] dark:text-white">
            Confidential Prayer Requests ({items.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Visible only to Pastors and Super Admins.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadRequests()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="p-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] text-center text-sm text-slate-500 dark:text-slate-400">
          No prayer requests have been submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white">
                    {item.fullName || 'Anonymous'}
                    {item.email && (
                      <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                        · {item.email}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {item.createdAt || 'Recently submitted'}
                    {' · '}
                    <span
                      className={
                        item.status === 'prayed'
                          ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                          : item.status === 'received'
                            ? 'text-[#8A6408] dark:text-[#E7C25A] font-medium'
                            : 'text-sky-700 dark:text-sky-400 font-medium'
                      }
                    >
                      {item.status === 'new'
                        ? 'New'
                        : item.status === 'received'
                          ? 'Received'
                          : 'Prayed For'}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Prayer request status"
                    value={item.status}
                    disabled={savingId === item.id}
                    onChange={(e) =>
                      void updateItem(
                        item,
                        e.target.value as PrayerStatus,
                        notesDraft[item.id] ?? item.adminNotes
                      )
                    }
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                  >
                    <option value="new">New</option>
                    <option value="received">Received</option>
                    <option value="prayed">Prayed For</option>
                  </select>

                  {isSuperAdmin &&
                    (confirmDeleteId === item.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            void removeItem(item.id);
                          }}
                          className="px-2 py-1 text-[11px] font-semibold rounded bg-rose-600 text-white"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 text-[11px] rounded border border-slate-200 dark:border-slate-700"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label="Delete prayer request"
                        className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ))}
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line bg-[#F8F9FB] dark:bg-[#080F1E] p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                {item.message}
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  maxLength={LIMITS.adminNotes}
                  value={notesDraft[item.id] ?? ''}
                  onChange={(e) =>
                    setNotesDraft((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Private pastoral note (e.g. followed up Sunday)…"
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                />
                <button
                  type="button"
                  disabled={savingId === item.id}
                  onClick={() =>
                    void updateItem(item, item.status, notesDraft[item.id] ?? '')
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Note
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MINISTRY INTERESTS PANEL (Embedded in MinistriesTab)
// ============================================================================

export function MinistryInterestsPanel() {
  const { showToast } = useChurchData();
  const [items, setItems] = useState<MinistryInterest[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadInterests = useCallback(async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'ministryInterests'), limit(150)));
      const rows: (MinistryInterest & { sortMs: number })[] = snap.docs.map((d) => {
        const data = d.data();
        const createdAtRaw = data.createdAt as { toMillis?: () => number } | undefined;
        return {
          id: d.id,
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          contactNumber: String(data.contactNumber || ''),
          preferredMinistry: String(data.preferredMinistry || ''),
          reason: String(data.reason || ''),
          status:
            data.status === 'contacted' || data.status === 'joined' ? data.status : 'new',
          createdAt: formatTimestamp(data.createdAt),
          sortMs: typeof createdAtRaw?.toMillis === 'function' ? createdAtRaw.toMillis() : 0,
        };
      });
      rows.sort((a, b) => b.sortMs - a.sortMs);
      setItems(rows);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'ministryInterests');
      } catch {
        showToast('Could not load ministry interest submissions.', 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void loadInterests();
  }, [loadInterests]);

  const updateStatus = async (id: string, status: InterestStatus) => {
    try {
      await updateDoc(doc(db, 'ministryInterests', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      showToast('Status updated.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `ministryInterests/${id}`);
      } catch {
        showToast('Could not update status.', 'error');
      }
    }
  };

  const removeItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'ministryInterests', id));
      setItems((prev) => prev.filter((r) => r.id !== id));
      showToast('Submission removed.', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `ministryInterests/${id}`);
      } catch {
        showToast('Could not delete submission.', 'error');
      }
    }
  };

  if (loading) {
    return (
      <div className="py-12 flex justify-center text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => void loadInterests()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-[#0F1F3D] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {items.length === 0 ? (
        <div className="p-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1B33] text-center text-sm text-slate-500 dark:text-slate-400">
          No ministry volunteer submissions yet.
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#8A6408] dark:text-[#E7C25A]">
                  {item.preferredMinistry} · {item.createdAt || 'Recently submitted'}
                </p>
                <p className="text-sm font-semibold text-[#0F1F3D] dark:text-white mt-0.5">
                  {item.fullName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.email} · {item.contactNumber}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Submission status"
                  value={item.status}
                  onChange={(e) => void updateStatus(item.id, e.target.value as InterestStatus)}
                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080F1E] text-[#0F1F3D] dark:text-white"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="joined">Joined</option>
                </select>
                {confirmDeleteId === item.id ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDeleteId(null);
                        void removeItem(item.id);
                      }}
                      className="px-2 py-1 text-[11px] font-semibold rounded bg-rose-600 text-white"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1 text-[11px] rounded border border-slate-200 dark:border-slate-700"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    aria-label="Delete submission"
                    className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {item.reason}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
