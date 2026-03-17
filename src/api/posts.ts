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

export const createPost = async ({ image, caption, author }: ICreatePost) => {
  const form = new FormData()
  form.append('image', image)
  form.append('caption', caption)
  form.append('author', author)

  return await api.post<IPost>('/posts', form)
}
