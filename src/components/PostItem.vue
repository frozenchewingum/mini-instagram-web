<template>
    <!-- Skeleton -->
    <div v-if="isLoading" class="animate-pulse flex flex-col bg-card border border-card-line rounded-xl p-4 gap-4">
        <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gray-300"></div>
            <div class="flex flex-col gap-2">
                <div class="w-32 h-3 bg-gray-300 rounded"></div>
                <div class="w-20 h-3 bg-gray-200 rounded"></div>
            </div>
        </div>
        <div class="w-full h-48 bg-gray-300 rounded-lg"></div>
        <div class="flex flex-col gap-2">
            <div class="w-3/4 h-3 bg-gray-300 rounded"></div>
            <div class="w-1/2 h-3 bg-gray-200 rounded"></div>
        </div>
    </div>

    <template v-else>
        <!-- Card -->
        <div v-if="post !== null && post !== undefined" class="flex flex-col bg-linear-to-br from-white via-gray-50 to-gray-100 
         border border-gray-200 shadow-sm hover:shadow-lg 
         transition-all duration-300 rounded-xl overflow-hidden" @click="onClickPostItem">
            <!-- Header -->
            <div class="flex items-center gap-3 p-4 bg-white/70 backdrop-blur">
                <div
                    class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-200 rounded-full">
                    <span class="font-medium text-body uppercase">{{
                        post?.author.slice(0, 2) }}</span>
                </div>
                <div class="flex flex-col">
                    <span class="font-semibold text-sm text-gray-800">{{ post?.author }}</span>
                    <span class="text-xs text-gray-400">{{ formatDate(post?.createdAt) }}</span>
                </div>
            </div>

            <!-- Image -->
            <div v-if="post?.imageUrl" class="bg-gray-100">
                <img :src="post?.imageUrl" class="w-full max-h-[400px] object-cover" alt="post image" />
            </div>

            <!-- Content -->
            <div class="p-4 flex flex-col gap-2 bg-white">
                <p v-if="post?.caption" class="text-sm text-gray-700">
                    {{ post?.caption }}
                </p>

                <!-- Actions -->
                <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center gap-4 text-gray-500">
                        <button @click.stop="onLike"
                            class="hover:text-gray-500 transition flex items-center gap-1 cursor-pointer">
                            <HeartIcon class="size-6 text-gray-600" aria-hidden="true" />{{ post?.likes ?? 0 }}
                        </button>
                        <button @click.stop="onComment"
                            class="hover:text-blue-500 transition flex items-center gap-1 cursor-pointer">
                            <ChatBubbleOvalLeftIcon class="size-6 text-gray-600" aria-hidden="true" />
                        </button>
                    </div>

                    <button @click.stop="onShare"
                        class="text-sm text-gray-400 hover:text-gray-600 font-medium cursor-pointer">
                        <PaperAirplaneIcon class="size-6 text-gray-600" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    </template>
</template>

<script setup lang="ts">
import type { IPost } from '@/types/post'
import { HeartIcon, ChatBubbleOvalLeftIcon, PaperAirplaneIcon } from '@heroicons/vue/24/outline'
import { formatDate } from '@/utils/date';

interface Props {
    post: IPost | null
    isLoading?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
    (e: 'click', post: IPost): void
    (e: 'like', post: IPost): void
    (e: 'comment', post: IPost): void
    (e: 'share', post: IPost): void
}>()

const onClickPostItem = () => {
    if (props.post)
        emit('click', props.post)
}

const onLike = () => {
    if (props.post)
        emit('like', props.post)
}

const onComment = () => {
    if (props.post)
        emit('comment', props.post)
}

const onShare = () => {
    if (props.post)
        emit('share', props.post)
}
</script>

<style scoped></style>
