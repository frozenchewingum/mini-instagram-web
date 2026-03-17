<template>
  <div class="flex flex-col gap-4 p-4">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <button @click="goBack" class="text-gray-500 hover:text-gray-700">← Back</button>
      <h2 class="text-lg font-semibold">Create Post</h2>
      <div></div> <!-- empty to balance flex -->
    </div>

    <!-- Image Upload -->
    <label for="file-upload" 
      class="w-full h-60 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition">
      <span v-if="!form.imagePreview" class="text-gray-400 text-sm">Click to upload or drag & drop</span>
      <img v-if="form.imagePreview" :src="form.imagePreview" class="w-full h-full object-cover rounded-lg" />
      <input id="file-upload" type="file" accept="image/*" @change="onFileChange" class="hidden" />
    </label>
    <p v-if="errors.image" class="text-red-500 text-sm">{{ errors.image }}</p>

    <!-- Author -->
    <input v-model="form.author" placeholder="Author name"
      class="w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
    <p v-if="errors.author" class="text-red-500 text-sm">{{ errors.author }}</p>

    <!-- Caption -->
    <textarea v-model="form.caption" placeholder="Write a caption..."
      class="w-full border rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
      rows="3" />
    <p v-if="errors.caption" class="text-red-500 text-sm">{{ errors.caption }}</p>

    <!-- Share Button -->
    <button :disabled="isSubmitting || !isValid" @click="submitPost"
      class="w-full bg-blue-500 text-white p-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50">
      <span v-if="!isSubmitting">Share</span>
      <div v-else class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </button>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/postStore'

const router = useRouter()
const postStore = usePostStore()
const { createNewPost } = postStore

const isSubmitting = ref(false)

const form = reactive({
  author: '',
  file: null as File | null,
  imagePreview: '' as string,
  caption: ''
})

const errors = reactive({ author: '', caption: '', image: '' })

const validate = () => {
  errors.author = ''
  errors.caption = ''
  errors.image = ''

  if (!form.author || form.author.length < 2 || form.author.length > 40) {
    errors.author = 'Author must be between 2 and 40 characters'
  }

  if (!form.caption || form.caption.length > 2200) {
    errors.caption = 'Caption is required and max 2200 characters'
  }

  if (!form.file) {
    errors.image = 'Image is required'
  } else {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(form.file.type)) errors.image = 'Only jpg, png, webp allowed'
    if (form.file.size > 1024 * 1024) errors.image = 'Image must be less than 1MB'
  }

  return !errors.author && !errors.caption && !errors.image
}

const isValid = computed(() => {
  return (
    form.author.length >= 2 && form.author.length <= 40 &&
    form.caption.length > 0 && form.caption.length <= 2200 &&
    form.file !== null
  )
})

const goBack = () => router.back()

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  form.file = file
  form.imagePreview = URL.createObjectURL(file)
}

const submitPost = async () => {
  if (!validate() || !form.file) return
  isSubmitting.value = true
  try {
    await createNewPost({ author: form.author, caption: form.caption, image: form.file as File })
    router.push('/')
  } catch (err) {
    console.error('Failed to create post', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped></style>
