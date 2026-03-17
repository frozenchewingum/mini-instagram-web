<template>
    <template v-if="posts && posts.length > 0">
        <div v-for="post in posts" @click="viewPost(post.id)">
            <div>{{ post.id }}</div>
            <img :src="post.imageUrl" />
            <div>{{ post.author }}</div>
        </div>
    </template>
    <PostDetailModal />
</template>
<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { usePostStore } from '@/stores/postStore';
import { useCommentStore } from '@/stores/commentStore';
import PostDetailModal from '@/components/PostDetailModal.vue';
const postStore = usePostStore();
const posts = computed(() => postStore.posts)
const { loadInitialPosts, loadPost, setIsPostModalOpen } = postStore;
const { loadComments } = useCommentStore();

onMounted(async () => {
    if (posts.value.length <= 0) {
        loadInitialPosts();
    }
})

const viewPost = (id: string) => {
    loadPost(id);
    loadComments(id);
    setIsPostModalOpen(true)
}

</script>
<style lang="ts">

</style>