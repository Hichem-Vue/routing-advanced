<template>
  <div class="user">
    <h1>User page</h1>
    <RouterLink to="/user/profile">Profile</RouterLink>
    <RouterLink to="/user/posts">Posts</RouterLink>
    <RouterView />
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped></style>
