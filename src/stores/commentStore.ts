import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { IComment } from '@/types/comment'
import { getComments } from '@/api/comments'
import { toast } from 'vue3-toastify'
import { ApiError } from '@/types/api'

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
      toastErrorMessage(error)
    } finally {
      commentLoading.value = false
    }
  }

  const clearComments = () => {
    comments.value = []
  }

  const toastErrorMessage = (error: ApiError) => {
    if (error) {
      toast.error(`${error.message} \n${error.details}`)
    } else {
      console.error(error)
    }
  }

  return {
    comments,
    commentLoading,
    loadComments,
    clearComments,
  }
})
