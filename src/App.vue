<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
// App.vue solo contiene el router-view
// La lógica de auth y navegación está en el store y router
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f0f2f5;
  color: #333;
}

#app {
  min-height: 100vh;
}
</style>