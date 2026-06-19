<template>
  <section class="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-wide text-blue-600">Project Detail</p>
    <h1 class="mt-3 text-3xl font-bold text-slate-950">Project ID: {{ id }}</h1>
    <p class="mt-4 max-w-2xl text-slate-600">
      You're viewing project number {{ id }}. Click step by step to explore another project.
    </p>

    <router-link
      class="mt-8 inline-flex rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
      to="/projects"
    >
      Back to Projects
    </router-link>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const id = computed(() => route.params.id)
</script>

<style lang="scss" scoped></style>
