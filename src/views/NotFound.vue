<template>
  <div class="page">
    <div class="card">
      <h1>404 - Page Not Found</h1>
      <p class="subtitle">
        No route matches
        <code>{{ $route.fullPath }}</code>
      </p>

      <button type="button" class="primary" @click="$router.push('/login')">Back to login</button>

      <p class="hint">
        Try visiting <code>/dashboard/overview</code> after logging in to see nested routes in
        action.
      </p>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  padding: 1.5rem;
}

.card {
  width: 100%;
  max-width: 520px;
  background: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  text-align: center;
}

h1 {
  margin: 0 0 0.75rem;
  font-size: 2rem;
}

.subtitle {
  margin: 0 0 1.5rem;
  color: #6b7280;
  font-size: 0.95rem;
}

.primary {
  border: none;
  border-radius: 999px;
  padding: 0.7rem 1.4rem;
  background: #111827;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition:
    background 0.15s,
    transform 0.05s;
}

.hint {
  margin-top: 1.25rem;
  font-size: 0.85rem;
  color: #9ca3af;
}

code {
  background: #f3f4f6;
  padding: 0.15rem 0.3rem;
  border-radius: 0.25rem;
}
</style>
