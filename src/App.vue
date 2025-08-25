<template>
  <!-- <HelloWorld/> -->
   <!-- <axiosbasic/> -->
  <cors/>
   <!-- <axiosPluss/> -->
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue';
// import axios from './components/axiosbasic.vue';
// import axiosPluss from './components/axiosPluss.vue';
import cors from './components/cors.vue';
export default {
  name: 'App',
  components: {
  //  HelloWorld,
  // axiosbasic,
  // axiosPluss,
  cors,
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
