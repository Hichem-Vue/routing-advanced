<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="title">Vue Advanced Routing</div>

      <nav>
        <h2>Dashboard</h2>

        <RouterLink to="/dashboard/overview">Overview</RouterLink>
        <RouterLink to="/dashboard/profile">Profile</RouterLink>
        <RouterLink to="/dashboard/settings">Settings</RouterLink>
      </nav>

      <button class="logout" @click="logout">Logout</button>
    </aside>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function logout() {
  localStorage.removeItem('user')
  router.push('/login')
}
</script>

<style scoped>
.layout {
  height: 100vh;
  display: grid;
  grid-template-columns: 260px 1fr;
  background: #f9fafb;
}

.sidebar {
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.25rem;
  background: #111827;
  color: #e5e7eb;
}

.title {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
}

nav {
  margin-bottom: 1.5rem;
}

nav h2 {
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #6b7280;
  margin: 0 0 0.5rem;
}

a {
  display: block;
  color: #e5e7eb;
  font-size: 0.95rem;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition:
    background 0.15s,
    color 0.15s;
}

a:hover {
  background: #1f2937;
}

.router-link-active {
  background: #1f2937;
  color: #ffffff;
}

.logout {
  /* margin-top: auto; */
  border: 1px solid #4b5563;
  background: transparent;
  color: #e5e7eb;
  border-radius: 999px;
  padding: 0.5rem 0.75rem;
  font-size: 0.9rem;
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s;
}

.logout:hover {
  background: #ef4444;
  border-color: #ef4444;
  color: #ffffff;
}

.content {
  padding: 1.5rem 2rem;
}
</style>
