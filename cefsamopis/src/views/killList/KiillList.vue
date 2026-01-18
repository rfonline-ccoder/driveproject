<template>
  <div class="killList">
    <div class="inner">
      <Header />
      <List :list="getKillerList" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Header from '@/components/killList/header/Header.vue';
import List from '@/components/killList/list/List.vue';
import store from '@/store';
import { Kill_Type } from './store';
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'VKillList',
  components: {
    Header,
    List
  },

  data() {
    return {
    }
  },

  mounted() {
    document.addEventListener("keyup", this.keyUp);
  },

  onUnmounted() {
    document.removeEventListener("keyup", this.keyUp);
  },

  computed: {
    getKillerList(): Kill_Type[] {
      return store.getters.getKillerList
    },
  },

  methods: {
    keyUp(event) {
      if (window.router.currentRoute._rawValue.fullPath !== '/killList') return;

      switch(event.keyCode) {
        case 27:
          this.onClose();
          return;
      }
    },

    onClose() {      
      RAGE.Client("client.killList.close");
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/KillList.module.scss';
</style>
