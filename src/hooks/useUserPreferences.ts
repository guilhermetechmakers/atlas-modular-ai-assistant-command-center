import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  fetchUserPreferences,
  createUserPreference,
  updateUserPreference,
  deleteUserPreference,
} from '@/api/userPreferences'
import type { UserPreferencesInsert, UserPreferencesUpdate } from '@/types/database/user_preferences'

const QUERY_KEY = ['user_preferences']

export function useUserPreferences(userId: string | undefined) {
  const queryClient = useQueryClient()
  const q = useQuery({
    queryKey: [...QUERY_KEY, userId ?? ''],
    queryFn: () => fetchUserPreferences(userId!),
    enabled: !!userId,
  })
  const create = useMutation({
    mutationFn: (payload: UserPreferencesInsert) => createUserPreference(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
  const update = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UserPreferencesUpdate }) =>
      updateUserPreference(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
  const remove = useMutation({
    mutationFn: deleteUserPreference,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
  return {
    data: q.data ?? [],
    isLoading: q.isLoading,
    error: q.error,
    refetch: q.refetch,
    create,
    update,
    remove,
  }
}
