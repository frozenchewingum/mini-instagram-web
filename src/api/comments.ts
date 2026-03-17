import { api } from './client'
import type { ICommentsResponse } from '@/types/comment'

export const getComments = async (id: string) => {
  return await api.get<ICommentsResponse>(`/comments/${id}`)
}
