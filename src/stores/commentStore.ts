import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { IComment } from '@/types/comment'
import { getComments } from '@/api/comments'

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<IComment[]>([])

  const commentLoading = ref<boolean>(false)
  const commentError = ref<string | null>(null)

  const loadComments = async (id: string) => {
    if (commentLoading.value) return
    comments.value = []
    commentLoading.value = true
    commentError.value = null

    try {
      const res = await getComments(id)
      comments.value = res.data.items
    } catch (error: any) {
    } finally {
      commentLoading.value = false
    }
  }

  const clearComments = () => {
    comments.value = []
  }

  return {
    comments,
    loadComments,
    clearComments,
  }
})
