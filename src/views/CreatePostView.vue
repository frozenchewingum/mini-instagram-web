<template>
  <div class="flex flex-col gap-4">

    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-3 sticky top-0 bg-white z-10">
      <div class="flex gap-4">
        <ChevronLeftIcon class="size-6 text-gray-600 cursor-pointer" aria-hidden="true" @click="goBack" />
      </div>
      <h1 class="text-xl font-semibold">New Post</h1>
      <div></div>
    </div>

    <!-- Image Upload -->
    <label for="file-upload" @click="touched.file = true" :class="[
      'w-full h-60 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition',
      errors.image && touched.file
        ? 'border-red-500 bg-red-50'
        : 'border-gray-300 bg-gray-100 hover:border-blue-400'
    ]">
      <template v-if="!form.imagePreview">
        <span class="text-center text-gray-400 text-sm">
          <ArrowUpOnSquareIcon class="size-6 text-gray-600 place-self-center" aria-hidden="true" />
          Click to upload
          <br />
          <span class="text-xs">JPG, PNG, WEBP (max 1MB)</span>
        </span>
      </template>

      <img v-else :src="form.imagePreview" class="w-full h-full object-cover rounded-lg" />

      <input id="file-upload" type="file" accept="image/*" @change="onFileChange" class="hidden" />
    </label>

    <p v-if="touched.file && errors.image" class="text-red-500 text-sm">
      {{ errors.image }}
    </p>

    <!-- Author -->
    <input v-model="form.author" @blur="touched.author = true" placeholder="Author name" :class="[
      'w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2',
      errors.author && touched.author
        ? 'border-red-500 focus:ring-red-400'
        : 'border-gray-400 focus:ring-blue-400'
    ]" />

    <p v-if="touched.author && errors.author" class="text-red-500 text-sm">
      {{ errors.author }}
    </p>

    <!-- Caption -->
    <div>
      <textarea v-model="form.caption" @blur="touched.caption = true" placeholder="Write a caption..." rows="3" :class="[
        'w-full border rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2',
        errors.caption && touched.caption
          ? 'border-red-500 focus:ring-red-400'
          : 'border-gray-400 focus:ring-blue-400'
      ]" />

      <!-- Character Counter -->
      <div class="text-xs text-gray-400 text-right">
        {{ form.caption.length }}/2200
      </div>
    </div>

    <p v-if="touched.caption && errors.caption" class="text-red-500 text-sm">
      {{ errors.caption }}
    </p>

    <!-- Share Button -->
    <button :disabled="isSubmitting || !isValid" @click="submitPost"
      class="w-full bg-blue-500 text-white p-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50">
      <span v-if="!isSubmitting">Share</span>
      <div v-else class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    </button>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/postStore'
import { ChevronLeftIcon, ArrowUpOnSquareIcon } from '@heroicons/vue/24/outline'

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

const errors = reactive({
  author: '',
  caption: '',
  image: ''
})

const touched = reactive({
  author: false,
  caption: false,
  file: false
})

const validateAuthor = () => {
  if (!form.author || form.author.length < 0 || form.author.length > 40) {
    errors.author = 'Author name must be between 2 and 40 characters'
  } else {
    errors.author = ''
  }
}

const validateCaption = () => {
  if (!form.caption || form.caption.length > 2200) {
    errors.caption = 'Caption is required and max 2200 characters'
  } else {
    errors.caption = ''
  }
}

const validateImage = () => {
  if (!form.file) {
    errors.image = 'Image is required'
  } else {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!validTypes.includes(form.file.type)) {
      errors.image = 'Only jpg, png, webp allowed'
    } else if (form.file.size > 1024 * 1024) {
      errors.image = 'Image must be less than 1MB'
    } else {
      errors.image = ''
    }
  }
}

watch(() => form.author, () => {
  if (touched.author) validateAuthor()
})

watch(() => form.caption, () => {
  if (touched.caption) validateCaption()
})

watch(() => form.file, () => {
  if (touched.file) validateImage()
})

const isValid = computed(() => {
  return (
    form.author.length >= 2 &&
    form.author.length <= 40 &&
    form.caption.length > 0 &&
    form.caption.length <= 2200 &&
    form.file !== null &&
    !errors.author &&
    !errors.caption &&
    !errors.image
  )
})


const goBack = () => router.back()

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  form.file = file
  form.imagePreview = URL.createObjectURL(file)

  touched.file = true
  validateImage()
}

const validate = () => {
  validateAuthor()
  validateCaption()
  validateImage()

  return !errors.author && !errors.caption && !errors.image
}

const submitPost = async () => {
  touched.author = true
  touched.caption = true
  touched.file = true

  if (!validate() || !form.file) return

  isSubmitting.value = true

  try {
    await createNewPost({
      author: form.author,
      caption: form.caption,
      image: form.file
    }).then((data) => {
      if (data) {
        setTimeout(() => {
          router.push('/')
        }, 1000)
      }
    })

  } catch (err) {
    console.error('Failed to create post', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped></style>