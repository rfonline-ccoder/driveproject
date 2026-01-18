<template>
  <div class="interect" v-show="Interect">
    <div class="inner">
      <img class="img" src="./assets/images/svg/interect.svg" alt="">
      <div class="text">
        <span class="title">{{ Interect.title }}</span>
        <div class="description">{{ Interect.description }}</div>
      </div>
      <div class="key">
        <img class="key-back" src="./assets/images/svg/circle.svg" alt="">
        E
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Interect_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HInterect',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setInterect', (interect: Interect_Type) => {
      store.commit('setInterect', interect);
    });
  },
  computed: {
    Interect() {
      return store.getters.interect
    }
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Interect.module.scss';
</style>
