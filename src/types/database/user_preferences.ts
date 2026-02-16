/**
 * Database types for user_preferences table
 * Generated: 2025-02-16
 */

export interface UserPreferences {
  id: string
  user_id: string
  title: string
  description: string | null
  status: 'active' | 'archived' | 'deleted'
  metadata: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface UserPreferencesInsert {
  id?: string
  user_id: string
  title: string
  description?: string | null
  status?: 'active' | 'archived' | 'deleted'
  metadata?: Record<string, unknown>
}

export interface UserPreferencesUpdate {
  title?: string
  description?: string | null
  status?: 'active' | 'archived' | 'deleted'
  metadata?: Record<string, unknown>
}

export type UserPreferencesRow = UserPreferences
