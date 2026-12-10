<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <h1>Garage Tracker</h1>
    <nav>
      <RouterLink to="/">Prehľad</RouterLink>
      <RouterLink to="/cars">Vozidlá</RouterLink>
      <RouterLink to="/fuel">Tankovanie</RouterLink>
      <RouterLink to="/service">Servis</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
nav {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}
.router-link-exact-active {
  font-weight: bold;
}
</style>