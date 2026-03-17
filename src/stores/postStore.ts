import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IPost, IPaginatedPosts, IGetPosts } from '@/types/post'
import { getPosts, getPostById, createPost } from '@/api/posts'
export const usePostStore = defineStore('post', () => {
  // getPosts
  const posts = ref<IPost[]>([])
  const hasMore = ref<boolean>(true)
  const nextCursor = ref<string>('')
  const postLimit = ref<string>('10')
  const listLoading = ref(false)
  const listError = ref<string | null>(null)

  const loadInitialPosts = async () => {
    posts.value = []
    nextCursor.value = new Date().toISOString()
    hasMore.value = true
    loadPosts()
  }

  const loadPosts = async () => {
    if (!hasMore.value || listLoading.value) return

    listLoading.value = true
    listError.value = null

    try {
      const res = await getPosts({ cursor: nextCursor.value, limit: postLimit.value })
      console.log(res)
      posts.value = [...posts.value, ...res.data.items]
      nextCursor.value = res.data.nextCursor
      hasMore.value = res.data.hasMore
    } catch (error: any) {
    } finally {
      listLoading.value = false
    }
  }

  // getPostById
  const currentPost = ref<IPost | null>(null)
  const postLoading = ref(false)
  const postError = ref<string | null>(null)

  const loadPost = async (id: string) => {
    if (postLoading.value) return
    postLoading.value = true
    postError.value = null

    try {
      const res = await getPostById(id)
      currentPost.value = res.data
    } catch (error: any) {
      postError.value = error.message || 'Failed to load post'
    } finally {
      postLoading.value = false
    }
  }

  //post modal
  const isPostModalOpen = ref<boolean>(false)

  const setIsPostModalOpen = (state: boolean) => {
    console.log('setPostModal = ', state)
    isPostModalOpen.value = state
  }

  const clearCurrentPost = () => {
    currentPost.value = null
  }

  return {
    posts,
    loadInitialPosts,
    loadPosts,
    currentPost,
    loadPost,
    isPostModalOpen,
    setIsPostModalOpen,
    clearCurrentPost,
  }
})
