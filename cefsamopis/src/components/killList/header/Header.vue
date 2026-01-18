<template>
  <div class="header">
    <div class="left">
      <div class="title">
        <img class="img" src="./assets/images/svg/header.svg" alt="">
        <div class="title-text">Килл лист</div>
      </div>
      <div class="description">Арендуйте транспорт на свой вкус и покоряйте солнечный стат Los Santos</div>
    </div>
    <div class="close">
      <span class="close-text">Закрыть</span>
      <div class="close-button" @click="close()">
        <img class="close-button-icon" src="./assets/images/svg/close.svg" alt="">
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'KillList-Header',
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
    close() {
      RAGE.Client("client.killList.close");
    }
  },
});
</script>

<style lang="scss" scoped>
@import './assets/style/Header.module.scss';
</style>
