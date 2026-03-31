<template>
  <section class="settings-page">
    <h1>User Settings</h1>

    <form class="settings-form">
      <section>
        <h2>Account Settings</h2>

        <div>
          <label for="username">Username</label>
          <input id="username" />
        </div>

        <div>
          <label for="email">Email</label>
          <input id="email" />
        </div>
      </section>

      <section>
        <h2>Security Settings</h2>

        <div>
          <label for="password">New Password</label>
          <input id="password" type="password" />
        </div>

        <div>
          <label for="confirmPassword">Confirm Password</label>
          <input id="confirmPassword" type="password" />
        </div>

        <div class="field-inline">
          <label for="twoFactor">Two-factor authentication</label>
          <input id="twoFactor" type="checkbox" />
        </div>
      </section>

      <section>
        <h2>Preferences</h2>

        <div>
          <label for="language">Language</label>
          <select id="language">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
        </div>
      </section>

      <div class="actions">
        <button type="submit" class="save-button">Save Settings</button>
      </div>
    </form>
  </section>
</template>

<script setup></script>

<style scoped>
h1 {
  margin-bottom: 0.5rem;
  font-size: 1.6rem;
}

.settings-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.settings-form section {
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
}

.settings-form section h2 {
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.settings-form section > div {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 0.75rem;
}

.settings-form section .field-inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #4b5563;
}

input[type='checkbox'] {
  width: 1rem;
  height: 1rem;
}

.error-text {
  margin: 0;
  font-size: 0.8rem;
  color: #b91c1c;
}

.actions {
  display: flex;
  justify-content: flex-end;
}

.save-button {
  padding: 0.5rem 1.25rem;
  border-radius: 999px;
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: 0.15s ease;
}

.save-button:hover:enabled {
  background-color: #2563eb;
  border-color: #2563eb;
  box-shadow: 0 2px 6px rgba(37, 99, 235, 0.22);
}

.save-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
