<template>
    <!-- Card -->
    <div class="flex flex-col bg-card border border-card-line shadow-2xs rounded-xl" @click="onClickPostItem">
        <div class="py-3 px-4 border-b border-card-header rounded-t-xl">
            <p class="mt-1 text-sm text-muted-foreground-1">
                <img class="w-10 h-10 rounded-full" src="/images/profile-picture-1.jpg" alt="Rounded avatar">
                <span class="w-40 h-10">{{ post.author }}</span>
                <span class="w-30 h-10">{{ post.createdAt }}</span>
            </p>
        </div>
        <div class="py-3 px-4 bg-surface border-b border-card-divider text-sm text-foreground">
            <img :src="post.imageUrl" />
        </div>
        <div class="p-4">
            <!-- Icons -->
            <h3 class="font-semibold text-foreground">
                Card title
            </h3>
            <p class="mt-2 text-muted-foreground-1">
                <span>{{ post.author }}</span>
            </p>
            <a class="mt-3 inline-flex items-center gap-x-1 text-sm font-semibold rounded-lg border border-transparent text-primary decoration-2 hover:text-primary-hover hover:underline focus:underline focus:outline-hidden focus:text-primary-focus disabled:opacity-50 disabled:pointer-events-none"
                href="#">
                Card link
                <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round">
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </a>
        </div>
    </div>
    <!-- End Card -->
</template>

<script setup lang="ts">
import type { IPost } from '@/types/post';
const props = defineProps<{
    post: IPost, commentCallback: {
        type: Function
    }
}>();

const onClickPostItem = () => {
}
</script>

<style scoped></style>