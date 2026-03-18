<template>
    <div>
        <TransitionRoot as="template" :show="open">
            <Dialog class="relative z-10" @close="toggleModal(false)">
                <!-- Backdrop -->
                <TransitionChild as="div" enter="ease-out duration-300" enter-from="opacity-0" enter-to="opacity-100"
                    leave="ease-in duration-200" leave-from="opacity-100" leave-to="opacity-0">
                    <div class="fixed inset-0 bg-black/70 transition-opacity"></div>
                </TransitionChild>

                <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div class="flex min-h-full items-center justify-center p-2 sm:p-4">
                        <TransitionChild as="div" enter="ease-out duration-300"
                            enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enter-to="opacity-100 translate-y-0 sm:scale-100" leave="ease-in duration-200"
                            leave-from="opacity-100 translate-y-0 sm:scale-100"
                            leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">

                            <!-- Modal -->
                            <DialogPanel
                                class="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-xl overflow-hidden shadow-xl flex">

                                <!-- LEFT: IMAGE -->
                                <div class="w-2/3 bg-black flex items-center justify-center relative">
                                    <!-- Skeleton -->
                                    <div v-if="postLoading" class="absolute inset-0 animate-pulse bg-gray-800"></div>

                                    <img v-if="post?.imageUrl" :src="post.imageUrl"
                                        class="max-h-full max-w-full object-contain transition-opacity duration-300"
                                        :class="{ 'opacity-0': postLoading, 'opacity-100': !postLoading }"
                                        @load="postLoading = false" @error="postLoading = false" />
                                </div>

                                <!-- RIGHT: CONTENT -->
                                <div class="w-1/3 flex flex-col">

                                    <!-- Header -->
                                    <div class="flex items-center border-b border-b-gray-300 justify-between p-4">
                                        <div class="flex items-center w-100 gap-4">
                                            <div
                                                class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-200 rounded-full">
                                                <span class="font-medium text-body uppercase">{{
                                                    post?.author.slice(0, 2) }}</span>
                                            </div>
                                            <div class="font-semibold text-sm">{{ post?.author }}</div>
                                        </div>
                                        <button @click="toggleModal(false)" class="text-gray-400 hover:text-gray-600">
                                            <XMarkIcon class="size-6 text-gray-600 cursor-pointer" aria-hidden="true" />
                                        </button>
                                    </div>

                                    <!-- Body (scrollable) -->
                                    <div class="flex-1 overflow-y-auto p-4 space-y-4">

                                        <!-- Skeleton -->
                                        <template v-if="postLoading || commentLoading">
                                            <div class="flex gap-4 items-center">
                                                <div class="w-10 h-10 bg-gray-300 rounded-full animate-pulse"></div>
                                                <div class="flex-1 space-y-2">
                                                    <div class="h-3 bg-gray-300 rounded w-1/3 animate-pulse"></div>
                                                    <div class="h-3 bg-gray-300 rounded w-2/3 animate-pulse"></div>
                                                </div>
                                            </div>

                                            <div v-for="i in 3" :key="i" class="space-y-2">
                                                <div class="h-3 bg-gray-300 rounded w-1/4 animate-pulse"></div>
                                                <div class="h-3 bg-gray-300 rounded w-3/4 animate-pulse"></div>
                                            </div>
                                        </template>

                                        <template v-else>
                                            <!-- Caption -->
                                            <div class="flex items-start gap-4">
                                                <div
                                                    class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-200 rounded-full">
                                                    <span class="font-medium text-body uppercase">{{
                                                        post?.author.slice(0, 2) }}</span>
                                                </div>
                                                <div class="flex flex-col w-60">
                                                    <div>
                                                        <span class="text-sm font-semibold mr-2">{{ post?.author
                                                        }}</span>
                                                        <span class="text-sm text-gray-700">{{ post?.caption }}</span>
                                                    </div>
                                                    <div>
                                                        <span class="text-xs text-gray-400">{{
                                                            formatDate(post?.createdAt) }}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <!-- Comments -->
                                            <div v-if="comments && comments.length > 0" class="space-y-2">
                                                <div v-for="comment in comments" :key="comment.id" class="text-sm">
                                                    <div class="flex items-start gap-4">
                                                        <div
                                                            class="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-gray-200 rounded-full">
                                                            <span class="font-medium text-body uppercase">{{
                                                                comment.author.slice(0, 2) }}</span>
                                                        </div>
                                                        <div class="flex flex-col w-60">
                                                            <div>
                                                                <div class="font-semibold text-sm mr-2">{{
                                                                    comment.author }}</div>
                                                                <span class="text-sm text-gray-700">{{ comment.text
                                                                }}</span>
                                                            </div>
                                                            <div>
                                                                <span class="text-xs text-gray-400">{{
                                                                    formatDate(comment?.createdAt) }}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </template>

                                    </div>

                                    <!-- Footer -->
                                    <div class="p-4">
                                        <input type="text" placeholder="Add a comment..."
                                            class="w-full ring-2 ring-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Dialog, DialogPanel, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { usePostStore } from '@/stores/postStore'
import { useCommentStore } from '@/stores/commentStore'
import { formatDate } from '@/utils/date'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const postStore = usePostStore()
const post = computed(() => postStore.currentPost)
const open = computed(() => postStore.isPostModalOpen)
const postLoading = computed(() => postStore.postLoading)
const { setIsPostModalOpen, clearCurrentPost } = postStore

const commentStore = useCommentStore()
const comments = computed(() => commentStore.comments)
const commentLoading = computed(() => commentStore.commentLoading)
const { clearComments } = commentStore

const toggleModal = (state: boolean) => {
    setIsPostModalOpen(state)

    if (!state) {
        setTimeout(() => {
            clearCurrentPost()
            clearComments()
        }, 300)
    }
}
</script>