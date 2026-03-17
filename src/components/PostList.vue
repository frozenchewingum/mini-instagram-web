<template>
    <div ref="containerRef" class="flex flex-col gap-6 max-w-xl mx-auto px-2 py-4">
        <!-- Posts -->
        <PostItem v-for="post in posts" :key="post.id" :post="post" @click="onClickPost" @like="onLike"
            @comment="onComment" @share="onShare" />

        <!-- Loading Indicator -->
        <div v-if="listLoading" class="flex flex-col items-center gap-3 py-6">
            <div class="w-10 h-10 border-4 border-gray-200 border-t-gray-500 rounded-full animate-spin"></div>
            <span class="text-sm text-gray-400">Loading more posts...</span>
        </div>

        <!-- End Message -->
        <div v-if="!hasMore && !listLoading" class="text-center text-gray-400 text-sm py-4">
            No more posts
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useInfiniteScroll } from '@vueuse/core'
import PostItem from './PostItem.vue'
import type { IPost } from '@/types/post'
import { usePostStore } from '@/stores/postStore'
import { useCommentStore } from '@/stores/commentStore'

const postStore = usePostStore();

const posts = computed(() => postStore.posts)
const hasMore = computed(() => postStore.hasMore)
const listLoading = computed(() => postStore.listLoading)
const { loadPosts, loadPost, setIsPostModalOpen } = postStore
const { loadComments } = useCommentStore()

const containerRef = ref<HTMLElement | null>(null)

// Infinite scroll
useInfiniteScroll(
    window,
    () => {
        loadPosts()
    },
    {
        distance: 100,
        interval: 200,
    }
)

const onClickPost = (post: IPost) => {

}

const onLike = (post: IPost) => {

}

const onComment = (post: IPost) => {
    loadPost(post.id);
    loadComments(post.id);
    setIsPostModalOpen(true)
}
const onShare = (post: IPost) => {

}

onMounted(() => {
    if (posts.value.length <= 0) {
        //loadInitialPosts();
    }
})
</script>

<style scoped></style>