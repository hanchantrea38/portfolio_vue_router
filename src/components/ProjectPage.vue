<template>
  <section class="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-wide text-violet-600">Projects</p>
    <h1 class="mt-3 text-3xl font-bold text-slate-950">Welcome to my project page</h1>
    <p class="mt-4 max-w-2xl text-slate-600">
      Choose a project below to view its route detail page.
    </p>

    <div class="mt-8">
      <ul class="grid gap-4 sm:grid-cols-3">
        <li>
          <router-link
            class="block rounded-lg border border-slate-200 bg-slate-50 p-5 font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            to="/projects/1"
          >
            Project 1
          </router-link>
        </li>
        <li>
          <router-link
            class="block rounded-lg border border-slate-200 bg-slate-50 p-5 font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            to="/projects/2"
          >
            Project 2
          </router-link>
        </li>
        <li>
          <router-link
            class="block rounded-lg border border-slate-200 bg-slate-50 p-5 font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            to="/projects/3"
          >
            Project 3
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped></style>
