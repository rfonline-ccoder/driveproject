<template>
  <div class="header">
    <img class="logo" src="./assets/images/svg/logo.svg" alt="">
    <div class="text">Встречайте осенний боевой пропуск! Выполняйте задания и получайте награды. Вы можете приобрести премиум
      пропуск, а также бонус к уровням, чтобы получать еще большге наград</div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
// import store from "@/store/index"

export default defineComponent({
  name: 'BPHeader',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Header.module.scss';
</style>
