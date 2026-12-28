<script setup>
import { Head, Link, usePage } from '@inertiajs/vue3'

// Props from the Zepa action; shared props: auth, csrf_token.
defineProps({ posts: Array, title: String })
const auth = usePage().props.auth
</script>

<template>
  <main>
    <Head :title="title" />
    <h1>{{ title }}</h1>
    <p>Signed in as {{ auth?.user ?? 'guest' }}</p>
    <ul>
      <li v-for="post in posts" :key="post.id">
        <Link :href="`/posts/${post.id}`">{{ post.title }}</Link>
      </li>
    </ul>
  </main>
</template>
