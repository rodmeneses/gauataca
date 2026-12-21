/** Write side: members. */
import { supabase } from '../supabase';
import { newId } from './shared';
import type { Proficiency, Role, VocalFlag } from '../../types';

/** Create a custom instrument in the catalog; returns its id. */
export async function createInstrument(name: string): Promise<string> {
  const id = newId('i');
  await supabase.from('instruments').insert({ id, name_es: name, name_en: name, is_basic: false }).throwOnError();
  return id;
}

/** Replace a member's instruments + vocals (delete then insert). */
export async function updateMemberInstruments(
  profileId: string,
  instruments: { id: string; lv: Proficiency }[],
  vocals: VocalFlag[],
): Promise<void> {
  await supabase.from('profile_instruments').delete().eq('profile_id', profileId).throwOnError();
  if (instruments.length) {
    await supabase.from('profile_instruments').insert(
      instruments.map((i) => ({ profile_id: profileId, instrument_id: i.id, proficiency: i.lv })),
    ).throwOnError();
  }
  await supabase.from('profile_vocals').delete().eq('profile_id', profileId).throwOnError();
  if (vocals.length) {
    await supabase.from('profile_vocals').insert(vocals.map((v) => ({ profile_id: profileId, flag: v }))).throwOnError();
  }
}

/** Complete sign-up onboarding: record instruments/vocals and mark onboarded. */
export async function onboard(
  profileId: string,
  instruments: { id: string; lv: Proficiency }[],
  vocals: VocalFlag[],
): Promise<void> {
  await updateMemberInstruments(profileId, instruments, vocals);
  await supabase.from('profiles').update({ onboarded: true }).eq('id', profileId).throwOnError();
}

/** Promote or demote a member (admin only; the DB refuses self-changes and demoting the last admin). */
export async function setMemberRole(profileId: string, role: Role): Promise<void> {
  await supabase.from('profiles').update({ role }).eq('id', profileId).throwOnError();
}

/** True when the member owns or appears in band data (money, gear, posts, RSVPs, votes…) and so can't be deleted. */
export async function memberHasData(profileId: string): Promise<boolean> {
  const { data } = await supabase.rpc('member_has_data', { target: profileId }).throwOnError();
  return data !== false;
}

/** Delete a member with no band data, and their login (admin only, never yourself). */
export async function deleteMember(profileId: string): Promise<void> {
  await supabase.rpc('delete_member', { target: profileId }).throwOnError();
}
