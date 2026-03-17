export interface IComment {
  author: string
  createdAt: string
  id: string
  postId: string
  text: string
}

export interface ICommentsResponse {
  items: IComment[]
  postId: string
}
