<template>
  <div class="auth">
    <div class="card">
      <h1>Register</h1>

      <form>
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
        Already have an account?
        <RouterLink to="/login">Back to login</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
@import url('@/assets/auth.css');

.primary {
  background: #10b981;
}

.primary:hover {
  background: #059669;
}
</style>
