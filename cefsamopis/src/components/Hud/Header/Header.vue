<template>
  <div class="header">
    <div class="top">
      <div class="x2" v-if="X2">X2</div>
      <img class="logo" src="./assets/images/svg/logo.svg" alt="">
    </div>
    <div class="bottom">
      <div class="box">
        <img class="box-img" src="./assets/images/svg/id.svg" alt="">
        <div class="box-text">
          <span class="dinamic">{{ Dinamic }}</span>
          <span class="static"> | #{{ Static }}</span>
        </div>
      </div>
      <div class="box">
        <img class="box-img" src="./assets/images/svg/online.svg" alt="">
        <div class="box-text">
          <span class="online">{{ Online }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"

export default defineComponent({
  name: 'HHeader',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    X2() {
      return store.getters.x2
    },
    Static() {
      return store.getters.static
    },
    Dinamic() {
      return store.getters.dinamic
    },
    Online() {
      return store.getters.online
    },
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setX2', (x2: boolean) => {
      store.commit('setX2', x2);
    });

    window.mp.events.add('server::hud:setStatic', (staticId: number) => {
      store.commit('setStatic', staticId);
    });

    window.mp.events.add('server::hud:setDinamic', (dinamic: number) => {
      store.commit('setDinamic', dinamic);
    });

    window.mp.events.add('server::hud:setOnline', (online: number) => {
      store.commit('setOnline', online);
    });
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Header.module.scss';
</style>
