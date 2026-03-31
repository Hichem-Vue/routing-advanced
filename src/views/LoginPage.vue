<template>
  <div class="auth">
    <div class="card">
      <h1>Login</h1>

      <form @submit.prevent="login">
        <label class="field">
          <span>Email</span>
          <input type="email" />
        </label>

        <label class="field">
          <span>Password</span>
          <input type="password" />
        </label>

        <button type="submit" class="primary">Login</button>
      </form>

      <p class="helper">
        Don't have an account?
        <RouterLink to="/register">Register Here</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

function login() {
  localStorage.setItem('user', 'Hichem')
  router.push(route.query.redirect)
}
</script>

<style scoped>
@import url('@/assets/auth.css');

.primary {
  background: #3b82f6;
}

.primary:hover {
  background: #2563eb;
}
</style>
