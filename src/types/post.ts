export interface IPost {
  id: string
  imageUrl: string
  caption: string
  author: string
  likes: number
  createdAt: string
}

export interface IPaginatedPosts {
  hasMore: boolean
  items: IPost[]
  nextCursor: string
}

export interface IGetPosts {
  cursor: string
  limit: string
}

export interface ICreatePost {
  author: string
  caption: string
  image: File | Blob | null
}
