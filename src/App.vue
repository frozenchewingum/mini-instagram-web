<template>
  <div class="min-h-screen bg-linear-to-b from-gray-100 to-gray-200 flex justify-center">
    <div class="w-full max-w-md">

      <!-- Global Header -->
      <header class="items-center justify-between px-4 py-3 sticky top-0 bg-white z-10 shadow-lg shadow-gray-500/50"
        :class="isHomePage ? 'flex' : 'hidden'">
        <h1 class="text-xl font-semibold">Mini Instagram</h1>
        <div class="flex gap-4">
          <PlusIcon class="size-6 text-gray-600 cursor-pointer" aria-hidden="true" @click="navigateAddPost" />
        </div>
      </header>

      <main class="app-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router"
import { PlusIcon } from "@heroicons/vue/24/outline";

const router = useRouter()
const route = useRoute()

const isHomePage = computed(() => route.path === '/')

const navigateAddPost = () => {
  router.push('/create');
}

</script>

<style scoped></style>