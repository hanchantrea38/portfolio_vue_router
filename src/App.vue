<template>
  <div class="min-h-screen bg-slate-100 text-slate-900">
    <nav class="border-b border-slate-200 bg-white/90 shadow-sm">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <router-link class="text-lg font-bold tracking-tight text-slate-950" to="/">
          CHANTREA HAN
        </router-link>

        <div class="flex items-center gap-2 rounded-full bg-slate-100 p-1">
          <router-link
            class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-950"
            active-class="bg-white text-slate-950 shadow-sm"
            to="/"
          >
            Home
          </router-link>
          <router-link
            class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-950"
            active-class="bg-white text-slate-950 shadow-sm"
            to="/about"
          >
            About
          </router-link>
          <router-link
            class="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-950"
            active-class="bg-white text-slate-950 shadow-sm"
            to="/projects"
          >
            Project
          </router-link>
        </div>
      </div>
    </nav>

    <main class="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
