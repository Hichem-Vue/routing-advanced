<script setup>
// This is a very simple nested route component rendered inside DashboardLayout.
</script>

<template>
  <section>
    <h1>Overview</h1>
    <p>Welcome to your dashboard overview.</p>
    <p>
      This section gives you a quick summary of your account and recent activity. From here, you can
      easily navigate to different parts of the dashboard such as your profile, settings, and other
      features. Use the sidebar or navigation menu to explore the available sections and manage your
      account efficiently.
    </p>
    <p>
      This is the Dashboard Overview page. It provides a general summary of the dashboard and acts
      as the main entry point for users after login. From here, users can navigate to other sections
      such as Profile, Settings, and other dashboard features.
    </p>
    <p>
      This is the default nested route under <code>/dashboard</code>. It is loaded lazily using a
      dynamic import in the router.
    </p>
    <ul class="list">
      <li>Try navigating to the Profile and Settings tabs in the sidebar.</li>
      <li>
        Log out using the button in the sidebar to see the global <code>beforeEach</code> guard in
        action.
      </li>
    </ul>
  </section>
</template>

<style scoped>
h1 {
  margin-bottom: 0.5rem;
  font-size: 1.6rem;
}

p {
  margin: 0 0 1rem;
  color: #4b5563;
}

.list {
  margin: 0;
  padding-left: 1.25rem;
  color: #4b5563;
}
</style>
