import { supabase } from '@/lib/supabase'
import type { UserPreferences, UserPreferencesInsert, UserPreferencesUpdate } from '@/types/database/user_preferences'

const TABLE = 'user_preferences'

export async function fetchUserPreferences(userId: string): Promise<UserPreferences[]> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []) as UserPreferences[]
}

export async function createUserPreference(
  payload: UserPreferencesInsert
): Promise<UserPreferences> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase.from(TABLE).insert(payload).select().single()
  if (error) throw new Error(error.message)
  return data as UserPreferences
}

export async function updateUserPreference(
  id: string,
  payload: UserPreferencesUpdate
): Promise<UserPreferences> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase.from(TABLE).update(payload).eq('id', id).select().single()
  if (error) throw new Error(error.message)
  return data as UserPreferences
}

export async function deleteUserPreference(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured')
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) throw new Error(error.message)
}
