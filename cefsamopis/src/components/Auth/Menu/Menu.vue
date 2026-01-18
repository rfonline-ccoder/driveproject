<template>
  <div class="menu">
    <img class="logo" src="../../../assets/images/png/logo.png" alt="">
    <span class="link" :class="{ 'active': page == 0 }" @click="select(0)">Авторизация</span>
    <span class="link" :class="{ 'active': page == 1 }" @click="select(1)">Регистрация</span>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'AMenu',
  props: {
    page: Number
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
    select(page: number) {
      this.$emit('select-page', page)
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Menu.module.scss';
</style>
