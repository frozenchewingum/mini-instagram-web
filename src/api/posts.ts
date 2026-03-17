import { api } from './client'
import type { IPost, IPaginatedPosts, IGetPosts, ICreatePost } from '@/types/post'

export const getPosts = async (params: IGetPosts) => {
  return await api.get<IPaginatedPosts>('/posts', {
    params,
  })
}

export const getPostById = async (id: string) => {
  return await api.get<IPost>(`/posts/${id}`)
}

export const createPost = async (payload: ICreatePost) => {
  const form = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    form.append(key, value as string | Blob)
  })

  return await api.post<IPost>('/posts', form)
}
