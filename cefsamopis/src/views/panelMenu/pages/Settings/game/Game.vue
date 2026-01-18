<template>
  <div class="game">
    <div class="box" v-for="(item, index) in getSettingsData.game" :key="index">
      <div class="box-title">{{ item.text }}</div>
      <div class="box-toggle" @click="changeToggle(item.uuid, !item.state)">
        <div class="box-toggle-circle" :class="{ 'box-toggle-circle-active': item.state }"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'SGame',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    getSettingsData() {
      return store.getters.getSettingsData
    },
  },
  methods: {
    changeToggle(uuid: number, state: boolean) {
      const object = this.getSettingsData.game.find((item) => item.uuid == uuid);

      if (!object) return;

      object.state = state;
      RAGE.Server("cef::playerPanel:settings:game:toggle", uuid, object.state);
    },
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Game.module.scss';
</style>
