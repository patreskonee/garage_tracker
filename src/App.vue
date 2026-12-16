<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="topbar">
    <div class="container bar">
      <h1>🚗 Garage Tracker</h1>
      <nav>
        <RouterLink to="/">Prehľad</RouterLink>
        <RouterLink to="/cars">Vozidlá</RouterLink>
        <RouterLink to="/fuel">Tankovanie</RouterLink>
        <RouterLink to="/service">Servis</RouterLink>
        <RouterLink to="/costs">Náklady</RouterLink>
      </nav>
    </div>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>

<style scoped>
.topbar {
  background: var(--road);
  color: #f1f2ee;
  border-bottom: 6px solid var(--mark);
}
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.bar h1 {
  font-size: 1.4rem;
  margin: 0;
}
nav {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
nav a {
  padding: 7px 14px;
  border-radius: 6px;
  color: #b7bcc2;
  text-decoration: none;
  font-weight: 600;
}
nav a.router-link-exact-active {
  background: var(--mark);
  color: var(--ink);
}
</style>