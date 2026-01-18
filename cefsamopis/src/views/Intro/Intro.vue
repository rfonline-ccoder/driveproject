<template>
  <div class="intro">
    <img class="ignore" src="./assets/images/svg/ignore.svg" alt="">
    <span class="text">Elision</span>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'VIntro',
  components: {
  },
});
</script>

<style lang="scss" scoped>
@import './assets/style/Intro.module.scss';
</style>
