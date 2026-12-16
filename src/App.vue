<script setup>
import { RouterLink, RouterView } from 'vue-router'
import logo from './assets/garage.png'
</script>

<template>
  <header class="topbar">
    <div class="container bar">
      <h1>
      <RouterLink to="/" class="brand">
      <img :src="logo" alt="" class="logo" />
      Garage Tracker
      </RouterLink>
      </h1>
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
  transition:
    background 0.15s,
    color 0.15s;
}

nav a:hover,
nav a:focus-visible {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
}

nav a.router-link-exact-active {
  background: var(--mark);
  color: var(--ink);
}

nav a.router-link-exact-active:hover,
nav a.router-link-exact-active:focus-visible {
  background: var(--mark);
  color: var(--ink);
  filter: brightness(0.92);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}
.brand:hover,
.brand:focus-visible {
  color: var(--mark);
}
.logo {
  width: 36px;
  height: 36px;
}
</style>