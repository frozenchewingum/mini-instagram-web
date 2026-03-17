<template>
  <div class="min-h-screen bg-gray-100 flex justify-center">
    <div class="w-full max-w-md bg-white">

      <!-- Global Header -->
      <header class="flex items-center justify-between px-4 py-3 border-b sticky top-0 bg-white z-10">
        <h1 class="text-xl font-semibold" @click="goHome">Mini Instagram</h1>
        <div class="flex gap-4">
          <span>❤️</span>
          <span>💬</span>
        </div>
      </header>

      <main class="app-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router"

const router = useRouter()

function goHome() {
  router.push("/")
}
</script>

<style scoped>
.app {
  max-width: 768px;
  margin: 0 auto;
  font-family: system-ui, -apple-system, sans-serif;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
}

.logo {
  cursor: pointer;
  font-size: 20px;
}

.nav a {
  margin-left: 16px;
  text-decoration: none;
  color: #333;
}

.nav a.router-link-active {
  font-weight: bold;
}

.app-main {
  padding: 16px 0;
}
</style>