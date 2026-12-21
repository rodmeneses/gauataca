/**
 * DataProvider: loads the whole dataset from Supabase and exposes it plus the
 * write mutations. Mutations write then reload silently (the on-screen data
 * stays put and swaps in place — no full-screen spinner). `mutating` is true
 * while a write + its refetch are in flight.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from './auth';
import * as opt from './optimistic';
import { createOfflineQueue } from './offlineQueue';
import { classifySaveError } from './errors';
import {
  addComment as apiAddComment, addEventMedia as apiAddEventMedia, addEventPhotos as apiAddEventPhotos, addTake as apiAddTake, createEvent as apiCreateEvent, createGear as apiCreateGear, createInstrument as apiCreateInstrument, createLink as apiCreateLink, deleteLink as apiDeleteLink,
  createSong as apiCreateSong, createThread as apiCreateThread, addThreadPollOption as apiAddThreadPollOption, createThreadPoll as apiCreateThreadPoll, createTransaction as apiCreateTransaction, deleteComment as apiDeleteComment, deleteEventMedia as apiDeleteEventMedia, deleteTake as apiDeleteTake, deleteThreadMedia as apiDeleteThreadMedia, deleteTransaction as apiDeleteTransaction, fetchAll, onboard as apiOnboard, pickPoll as apiPickPoll,
  setEventPinned as apiSetEventPinned, setEventState as apiSetEventState, setEventSetlist as apiSetEventSetlist, setRsvp as apiSetRsvp, setSongInstruments as apiSetSongInstruments, setSongLinks as apiSetSongLinks, setEventLinks as apiSetEventLinks,
  addThreadMedia as apiAddThreadMedia, addThreadRefs as apiAddThreadRefs, settleEvent as apiSettleEvent, setCommentReaction as apiSetCommentReaction, setThreadArchived as apiSetThreadArchived, setThreadPinned as apiSetThreadPinned, setThreadReaction as apiSetThreadReaction, submitFeedback as apiSubmitFeedback, transferCustody as apiTransferCustody, updateEvent as apiUpdateEvent, updateMemberInstruments as apiUpdateMemberInstruments, setMemberRole as apiSetMemberRole, memberHasData as apiMemberHasData, deleteMember as apiDeleteMember, updateSong as apiUpdateSong, updateTransaction as apiUpdateTransaction, voteThreadPoll as apiVoteThreadPoll,
  createAvailabilityPoll as apiCreateAvailabilityPoll, deleteAvailabilityPoll as apiDeleteAvailabilityPoll, setAvailability as apiSetAvailability, setAvailabilityArchived as apiSetAvailabilityArchived, setAvailabilityClosed as apiSetAvailabilityClosed, updateAvailabilityPoll as apiUpdateAvailabilityPoll,
  uploadEventPhoto as apiUploadEventPhoto, uploadForumPhoto as apiUploadForumPhoto, uploadProof as apiUploadProof, type DataSnapshot,
} from './api';
import type { AvailabilityAnswer, AvailabilitySlot, AvailabilitySlotInput, EventType, LinkCategory, GearCondition, GenreId, LinkKind, Proficiency, ProofKind, ReactionKind, Role, RsvpStatus, TxCategory, TxKind, VocalFlag } from '../types';
import { logError } from './log';

export interface CreateThreadInput { title: string; body: string; }
export interface CreateEventInput { title: string; venue: string; date: string; time: string; hours: number; fee: number; cost: number; note: string; type: EventType; }
export interface CreateSongInput { title: string; genre: GenreId; key: string; bpm: number; dur: string; }
export interface EventLinkInput { label: string; url: string; }
export interface SongLinkInput { kind: LinkKind; label: string; url: string; }
export interface CreateTxInput { kind: TxKind; amt: number; date: string; desc: string; proof: string | null; proofKind: ProofKind; event?: string; gear?: string; category?: TxCategory; contributor?: string; }
export interface CreateGearInput { name: string; cost: number; date: string; custodian: string; cond: GearCondition; note: string; boughtBy: string; proof: string | null; proofKind: ProofKind; }
export interface FeedbackInput { sound: number; perf: number; log: number; energy: number; well: string; improve: string; anon: boolean; }

export interface DataValue extends DataSnapshot {
  loading: boolean;
  /** Non-null when a live fetch failed (e.g. schema not applied yet). */
  error: string | null;
  /** True while a mutation and its follow-up refetch are in flight. */
  mutating: boolean;
  reload: (opts?: { silent?: boolean }) => Promise<void>;
  createEvent: (input: CreateEventInput) => Promise<string | undefined>;
  updateEvent: (id: string, input: CreateEventInput) => Promise<void>;
  createSong: (input: CreateSongInput) => Promise<string | undefined>;
  updateSong: (id: string, input: CreateSongInput) => Promise<void>;
  setSongLinks: (songId: string, links: SongLinkInput[]) => Promise<void>;
  setEventLinks: (eventId: string, links: EventLinkInput[]) => Promise<void>;
  createTransaction: (input: CreateTxInput) => Promise<void>;
  updateTransaction: (id: string, input: CreateTxInput) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  createGear: (input: CreateGearInput) => Promise<void>;
  createInstrument: (name: string) => Promise<string | undefined>;
  onboard: (instruments: { id: string; lv: Proficiency }[], vocals: VocalFlag[]) => Promise<void>;
  updateMemberInstruments: (profileId: string, instruments: { id: string; lv: Proficiency }[], vocals: VocalFlag[]) => Promise<void>;
  /** Promote/demote a member (admin only). */
  setMemberRole: (profileId: string, role: Role) => Promise<void>;
  /** Whether a member has band data that blocks deleting them. */
  memberHasData: (profileId: string) => Promise<boolean>;
  /** Delete a member with no band data; resolves true on success. */
  deleteMember: (profileId: string) => Promise<boolean | undefined>;
  setSongInstruments: (songId: string, instrumentIds: string[]) => Promise<void>;
  addTake: (eventId: string, songId: string, url: string) => Promise<void>;
  deleteTake: (id: string) => Promise<void>;
  addEventMedia: (eventId: string, kind: 'photo' | 'video', label: string, url: string) => Promise<void>;
  /** Insert several uploaded photo URLs into an event in one write; resolves true on success. */
  addEventPhotos: (eventId: string, urls: string[]) => Promise<boolean | undefined>;
  deleteEventMedia: (id: number) => Promise<void>;
  /** Upload an event photo (already compressed); resolves to its public URL. */
  uploadEventPhoto: (blob: Blob, thumb?: Blob | null) => Promise<string | undefined>;
  setRsvp: (eventId: string, status: RsvpStatus | null) => Promise<void>;
  /** Pin/unpin an event. */
  setEventPinned: (id: string, pinned: boolean) => Promise<void>;
  /** Cancel/reinstate an event. */
  setEventState: (id: string, state: 'active' | 'cancelled') => Promise<void>;
  createLink: (input: { title: string; url: string; category: LinkCategory }) => Promise<void>;
  /** Hides the link now and deletes it after the undo window; returns an `undo` that cancels it. */
  deleteLink: (id: number) => () => void;
  createThread: (input: CreateThreadInput) => Promise<string | undefined>;
  /** Add a comment — or, with `parentId`, a one-level reply. Resolves to the new comment id. */
  addComment: (threadId: string, body: string, parentId?: number | null) => Promise<number | undefined>;
  setThreadReaction: (threadId: string, kind: ReactionKind | null) => Promise<void>;
  setCommentReaction: (commentId: number, kind: ReactionKind | null) => Promise<void>;
  /** Delete a comment (and its replies) after the undo window; returns an `undo` that cancels it. */
  deleteComment: (commentId: number) => () => void;
  /** Pin/unpin a forum idea. */
  setThreadPinned: (id: string, pinned: boolean) => Promise<void>;
  /** Archive/unarchive a forum idea. */
  setThreadArchived: (id: string, archived: boolean) => Promise<void>;
  addThreadMedia: (threadId: string, urls: string[], commentId?: number | null) => Promise<boolean | undefined>;
  deleteThreadMedia: (id: number) => Promise<void>;
  addThreadRefs: (threadId: string, refs: { kind: 'song' | 'event'; id: string }[], commentId?: number | null) => Promise<boolean | undefined>;
  /** Upload a forum photo (already compressed); resolves to its public URL. */
  uploadForumPhoto: (blob: Blob, thumb?: Blob | null) => Promise<string | undefined>;
  submitFeedback: (eventId: string, input: FeedbackInput) => Promise<void>;
  pickPoll: (eventId: string, optionIndex: number) => Promise<void>;
  transferCustody: (gearId: string, toMemberId: string) => Promise<void>;
  setEventSetlist: (eventId: string, songIds: string[]) => Promise<void>;
  settleEvent: (eventId: string, input: { happened: boolean; fee: number; cost: number }) => Promise<void>;
  /** Attach a poll to an idea (created alongside it). */
  createThreadPoll: (threadId: string, question: string, options: string[], multiple: boolean) => Promise<void>;
  /** Add an option to an idea's existing poll. */
  addThreadPollOption: (threadId: string, label: string) => Promise<void>;
  /** Set the signed-in member's vote on a poll option. */
  voteThreadPoll: (optionId: number) => Promise<void>;
  /** Propose candidate slots (date + optional hours) for a gig (admin); resolves to the new poll id. */
  createAvailabilityPoll: (input: { title: string; slots: AvailabilitySlotInput[] }) => Promise<number | undefined>;
  /** Rename a poll and change its slots (admin); `current` is the poll's slots before the edit. */
  updateAvailabilityPoll: (id: number, input: { title: string; slots: AvailabilitySlotInput[] }, current: AvailabilitySlot[]) => Promise<void>;
  /** Set (or clear, with `null`) the signed-in member's answer for one candidate slot. */
  setAvailability: (pollId: number, slotId: number, answer: AvailabilityAnswer | null) => Promise<void>;
  setAvailabilityClosed: (id: number, closed: boolean) => Promise<void>;
  setAvailabilityArchived: (id: number, archived: boolean) => Promise<void>;
  deleteAvailabilityPoll: (id: number) => Promise<void>;
  /** Upload a receipt/invoice file; resolves to its public URL. */
  uploadProof: (file: File) => Promise<string | undefined>;
}

const DataContext = createContext<DataValue | null>(null);

const EMPTY: DataSnapshot = {
  songs: [],
  events: [],
  transactions: [],
  gear: [],
  threads: [],
  links: [],
  members: [],
  instruments: [],
  takes: [],
  availability: [],
  myPollPicks: {},
};

const offlineQueue = createOfflineQueue();

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [snap, setSnap] = useState<DataSnapshot>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<opt.PendingDeletes>(opt.NO_PENDING_DELETES);
  const visible = useMemo(() => opt.hideDeleted(snap, pending), [snap, pending]);

  const reload = useCallback(async (opts?: { silent?: boolean }) => {
    // A silent reload (after a mutation) keeps the current screen mounted and
    // swaps the data in place — no full-screen spinner, no flicker.
    if (!opts?.silent) {
      setLoading(true);
      setError(null);
    }
    try {
      setSnap(await fetchAll(user?.id ?? null));
    } catch (err) {
      logError('Failed to load data:', err);
      if (opts?.silent) {
        // Don't tear down the screen for a failed background refetch — the
        // write itself likely succeeded; just surface it like any mutation error.
        window.dispatchEvent(new CustomEvent('guataca:mutation-error', { detail: { reason: classifySaveError(err) } }));
      } else {
        setSnap(EMPTY);
        setError(err instanceof Error ? err.message : String(err));
      }
    } finally {
      if (!opts?.silent) setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    void reload();
  }, [reload]);

  // Replay writes that were queued while offline, then refresh from the server.
  useEffect(() => {
    const onOnline = async () => {
      if (offlineQueue.size() === 0) return;
      const failed = await offlineQueue.flush();
      // Jobs put back because the connection dropped again will replay on the next reconnect.
      if (offlineQueue.size() === 0 || failed > 0) window.dispatchEvent(new CustomEvent('guataca:queue-flushed', { detail: { failed } }));
      await reload({ silent: true });
    };
    const handler = () => { void onOnline(); };
    window.addEventListener('online', handler);
    return () => window.removeEventListener('online', handler);
  }, [reload]);

  const value = useMemo<DataValue>(() => {
    const uid = user?.id ?? '';
    // `patch` paints the expected result immediately; the silent refetch below
    // replaces it with server truth (and so undoes it if the write failed).
    const run = async <T,>(fn: () => Promise<T>, patch?: opt.Patch): Promise<T | undefined> => {
      // Don't let a write hang on a dead connection — queue it (and show the
      // expected result) to replay on reconnect; OfflineBanner tells the user.
      // The service worker never caches writes.
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        if (patch) setSnap(patch);
        offlineQueue.push(fn);
        window.dispatchEvent(new Event('guataca:offline-write'));
        return undefined;
      }
      if (patch) setSnap(patch);
      setMutating(true);
      try {
        const result = await fn();
        await reload({ silent: true });
        return result;
      } catch (err) {
        logError('Mutation failed:', err);
        window.dispatchEvent(new CustomEvent('guataca:mutation-error', { detail: { reason: classifySaveError(err), retry: () => { void run(fn, patch); } } }));
        return undefined;
      } finally {
        setMutating(false);
      }
    };
    // Hide the item at once, send the delete after the undo window, and let Undo cancel it.
    // The id stays hidden until the write (and its refetch) finish, so an unrelated
    // reload in the meantime can't bring the item back.
    const deferDelete = (kind: keyof opt.PendingDeletes, id: number, fn: () => Promise<unknown>): (() => void) => {
      const drop = () => setPending((p) => ({ ...p, [kind]: p[kind].filter((x) => x !== id) }));
      setPending((p) => ({ ...p, [kind]: [...p[kind], id] }));
      const timer = window.setTimeout(() => { void run(fn).finally(drop); }, opt.UNDO_WINDOW_MS);
      return () => { window.clearTimeout(timer); drop(); };
    };
    return {
      ...visible,
      loading,
      mutating,
      error,
      reload,
      createEvent: (input) => run(() => apiCreateEvent(input, uid)),
      updateEvent: (id, input) => run(() => apiUpdateEvent(id, input, uid)),
      createSong: (input) => run(() => apiCreateSong(input, uid)),
      updateSong: (id, input) => run(() => apiUpdateSong(id, input, uid)),
      setSongLinks: (songId, links) => run(() => apiSetSongLinks(songId, links)),
      setEventLinks: (eventId, links) => run(() => apiSetEventLinks(eventId, links)),
      createTransaction: (input) => run(() => apiCreateTransaction(input, uid)),
      updateTransaction: (id, input) => run(() => apiUpdateTransaction(id, input, uid)),
      deleteTransaction: (id) => run(() => apiDeleteTransaction(id)),
      createGear: (input) => run(() => apiCreateGear(input, uid)),
      createInstrument: (name) => run(() => apiCreateInstrument(name)),
      onboard: (instruments, vocals) => run(() => apiOnboard(uid, instruments, vocals)),
      updateMemberInstruments: (profileId, instruments, vocals) => run(() => apiUpdateMemberInstruments(profileId, instruments, vocals)),
      setMemberRole: (profileId, role) => run(() => apiSetMemberRole(profileId, role)),
      memberHasData: (profileId) => apiMemberHasData(profileId),
      deleteMember: (profileId) => run(async () => { await apiDeleteMember(profileId); return true; }),
      setSongInstruments: (songId, instrumentIds) => run(() => apiSetSongInstruments(songId, instrumentIds)),
      addTake: (eventId, songId, url) => run(() => apiAddTake(eventId, songId, url)),
      deleteTake: (id) => run(() => apiDeleteTake(id)),
      addEventMedia: (eventId, kind, label, url) => run(() => apiAddEventMedia(eventId, { kind, labelEs: label, labelEn: label, url }, uid)),
      addEventPhotos: (eventId, urls) => run(() => apiAddEventPhotos(eventId, urls, uid)),
      deleteEventMedia: (id) => run(() => apiDeleteEventMedia(id)),
      uploadEventPhoto: async (blob, thumb) => {
        return apiUploadEventPhoto(blob, thumb);
      },
      setRsvp: (eventId, status) => run(() => apiSetRsvp(eventId, status, uid), opt.rsvp(eventId, status, uid)),
      setEventPinned: (id, pinned) => run(() => apiSetEventPinned(id, pinned), opt.pinEvent(id, pinned)),
      setEventState: (id, state) => run(() => apiSetEventState(id, state)),
      createLink: (input) => run(() => apiCreateLink(input, uid)),
      deleteLink: (id) => deferDelete('links', id, () => apiDeleteLink(id)),
      createThread: (input) => run(() => apiCreateThread(input, uid)),
      addComment: (threadId, body, parentId = null) => run(() => apiAddComment(threadId, body, uid, parentId)),
      setThreadReaction: (threadId, kind) => run(() => apiSetThreadReaction(threadId, kind, uid), opt.reactToThread(threadId, kind, uid)),
      setCommentReaction: (commentId, kind) => run(() => apiSetCommentReaction(commentId, kind, uid)),
      deleteComment: (commentId) => deferDelete('comments', commentId, () => apiDeleteComment(commentId)),
      setThreadPinned: (id, pinned) => run(() => apiSetThreadPinned(id, pinned), opt.pinThread(id, pinned)),
      setThreadArchived: (id, archived) => run(() => apiSetThreadArchived(id, archived), opt.archiveThread(id, archived)),
      addThreadMedia: (threadId, urls, commentId = null) => run(() => apiAddThreadMedia(threadId, urls, uid, commentId)),
      deleteThreadMedia: (id) => run(() => apiDeleteThreadMedia(id)),
      addThreadRefs: (threadId, refs, commentId = null) => run(() => apiAddThreadRefs(threadId, refs, uid, commentId)),
      uploadForumPhoto: async (blob, thumb) => {
        return apiUploadForumPhoto(blob, thumb);
      },
      submitFeedback: (eventId, input) => run(() => apiSubmitFeedback(eventId, input, uid)),
      pickPoll: (eventId, optionIndex) => run(() => apiPickPoll(eventId, optionIndex, uid)),
      transferCustody: (gearId, toMemberId) => run(() => apiTransferCustody(gearId, toMemberId, uid)),
      setEventSetlist: (eventId, songIds) => run(() => apiSetEventSetlist(eventId, songIds, uid)),
      settleEvent: (eventId, input) => run(() => apiSettleEvent(eventId, input, uid)),
      createThreadPoll: (threadId, question, options, multiple) => run(() => apiCreateThreadPoll(threadId, question, options, multiple, uid)),
      addThreadPollOption: (threadId, label) => run(() => apiAddThreadPollOption(threadId, label)),
      voteThreadPoll: (optionId) => run(() => apiVoteThreadPoll(optionId, uid)),
      createAvailabilityPoll: (input) => run(() => apiCreateAvailabilityPoll(input, uid)),
      updateAvailabilityPoll: (id, input, current) => run(() => apiUpdateAvailabilityPoll(id, input, current)),
      setAvailability: (pollId, slotId, answer) => run(() => apiSetAvailability(pollId, slotId, answer, uid), opt.answerAvailability(pollId, slotId, answer, uid)),
      setAvailabilityClosed: (id, closed) => run(() => apiSetAvailabilityClosed(id, closed), opt.closeAvailability(id, closed)),
      setAvailabilityArchived: (id, archived) => run(() => apiSetAvailabilityArchived(id, archived), opt.archiveAvailability(id, archived)),
      deleteAvailabilityPoll: (id) => run(() => apiDeleteAvailabilityPoll(id)),
      uploadProof: async (file) => {
        return apiUploadProof(file);
      },
    };
  }, [visible, loading, mutating, error, reload, user?.id]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside <DataProvider>');
  return ctx;
}
