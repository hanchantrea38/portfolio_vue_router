<template>
  <section class="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-wide text-blue-600">Portfolio</p>
    <h1 class="mt-3 text-3xl font-bold text-slate-950">Welcome to the home page</h1>
    <p class="mt-4 max-w-2xl text-slate-600">
      This is the portfolio page about CHANTREA HAN. Explore the app using Vue Router and
      Tailwind CSS styling.
    </p>

    <div class="mt-8 flex flex-wrap gap-3">
      <router-link
        class="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        to="/projects"
      >
        View Projects
      </router-link>
      <router-link
        class="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        to="/about"
      >
        About Page
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped></style>
