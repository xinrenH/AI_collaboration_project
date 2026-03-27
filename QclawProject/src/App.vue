<template>
  <div class="app-container">
    <router-view />
  </div>
</template>

<script setup>
</script>

<style lang="scss">
@import './assets/styles/main.scss';

.app-container {
  min-height: 100vh;
  background: var(--gradient-bg);
}
</style>
