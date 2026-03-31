<script setup></script>

<template>
  <section>
    <h1>Profile Page</h1>

    <div class="profile-layout">
      <article class="profile-card">
        <div class="avatar">
          <span>JD</span>
        </div>
        <div class="profile-main">
          <h2 class="profile-name">Jane Doe</h2>
          <p class="profile-role">Frontend Developer</p>
          <p class="profile-email">jane.doe@example.com</p>
          <p class="profile-bio">
            I'm a frontend developer with a passion for building user-friendly and efficient web
            applications.
          </p>
        </div>
      </article>

      <aside class="profile-info">
        <h2>Profile Information</h2>
        <div class="info-list">
          <div>
            <span>Username</span>
            <span>janedoe</span>
          </div>
          <div>
            <span>Email</span>
            <span>jane.doe@example.com</span>
          </div>
          <div>
            <span>Phone</span>
            <span>+1 (555) 123-4567</span>
          </div>
          <div>
            <span>Joined</span>
            <span>January 15, 2022</span>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
h1 {
  margin-bottom: 0.5rem;
  font-size: 1.6rem;
}

.profile-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .profile-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

.profile-card,
.profile-info {
  background-color: #ffffff;
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.profile-card {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 999px;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 600;
}

.profile-main {
  flex: 1;
}

.profile-name {
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
  font-weight: 600;
}

.profile-role {
  margin: 0 0 0.25rem;
  color: #4b5563;
  font-size: 0.95rem;
}

.profile-email {
  margin: 0 0 0.75rem;
  color: #6b7280;
  font-size: 0.9rem;
}

.profile-bio {
  margin: 0;
  color: #4b5563;
  font-size: 0.95rem;
}

.profile-info h2 {
  margin: 0 0 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
}

.profile-info .info-list > div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.profile-info .info-list > div:last-child {
  border-bottom: none;
}
</style>
