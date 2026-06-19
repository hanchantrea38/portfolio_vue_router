<template>
  <section class="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
    <p class="text-sm font-semibold uppercase tracking-wide text-rose-600">404</p>
    <h1 class="mt-3 text-3xl font-bold text-slate-950">Page Not Found</h1>
    <p class="mx-auto mt-4 max-w-xl text-slate-600">
      The page you are looking for does not exist. You can return to the home page and keep exploring.
    </p>

    <router-link
      class="mt-8 inline-flex rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
      to="/"
    >
      Go Back Home
    </router-link>
  </section>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped></style>
