<template>
  <div class="aim">
    <div class="time" v-if="getSettingsData.aim[0].type == 'view'">
      <div class="box">
        <img class="box-scope" :src="require(`./assets/images/svg/${getViewScope}.svg`)" alt="">
        <img class="box-back" src="./assets/images/day.png" alt="">
      </div>
      <div class="box">
        <img class="box-scope" :src="require(`./assets/images/svg/${getViewScope}.svg`)" alt="">
        <img class="box-back" src="./assets/images/night.png" alt="">
      </div>
    </div>
    <div class="box" v-for="(item, index) in getSettingsData.aim" :key="index">
      <div class="box-title">{{ item.text }}</div>
      <div class="box-view" v-if="item.type == 'view'">
        <div class="box-view-block" @click="selectScope(item.uuid, { key: 'viewScope', value: 'half' })"
          :class="{ 'box-view-block-active': item.viewScope == 'half' }">
          <img class="box-view-block-scope" src="./assets/images/svg/half.svg" alt="">
        </div>
        <div class="box-view-block" @click="selectScope(item.uuid, { key: 'viewScope', value: 'full' })"
          :class="{ 'box-view-block-active': item.viewScope == 'full' }">
          <img class="box-view-block-scope" src="./assets/images/svg/full.svg" alt="">
        </div>
        <div class="box-view-block" @click="selectScope(item.uuid, { key: 'viewScope', value: 'point' })"
          :class="{ 'box-view-block-active': item.viewScope == 'point' }">
          <img class="box-view-block-scope" src="./assets/images/svg/point.svg" alt="">
        </div>
      </div>
      <div class="box-toggle" v-if="item.type == 'toggle'" @click="changeToggle(item.uuid, !item.state)">
        <div class="box-toggle-circle" :class="{ 'box-toggle-circle-active': item.state }"></div>
      </div>
      <div class="box-progress" v-if="item.type == 'progress'">
        <input class="box-progress-range" v-model="item.progress" type="range" min="0" max="100" step="1"
          :style="{ backgroundSize: item.progress + '% 100%' }"
          @input="onChange(item.uuid, item.progress != undefined ? item.progress : 0)">
        <div class="box-progress-text">{{ item.progress }}</div>
      </div>
      <div class="box-list" v-if="item.type == 'list'">
        <div class="box-list-controller" @click="scrollList('left', item.uuid)">
          <img class="box-list-controller-img" src="./assets/images/svg/arrowLeft.svg" alt="">
        </div>
        <div class="box-list-text">{{ item.list != undefined ? item.list[item.selected] : [] }}</div>
        <div class="box-list-controller" @click="scrollList('right', item.uuid)">
          <img class="box-list-controller-img" src="./assets/images/svg/arrowRight.svg" alt="">
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'SAim',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    getViewScope(): string | boolean {
      return this.getSettingsData.aim[0].viewScope as string | boolean
    },
    getSettingsData() {
      return store.getters.getSettingsData
    },
  },
  methods: {
    selectScope(uuid: number, data) {
      const object = this.getSettingsData.aim.find((item) => item.uuid == uuid);

      if (!object) return;

      object[data.key] = data.value;
      RAGE.Server("cef::playerPanel:settings:aim:scope", uuid, data.key, data.value);
    },
    changeToggle(uuid: number, state: boolean) {
      const object = this.getSettingsData.aim.find((item) => item.uuid == uuid);

      if (!object) return;

      object.state = state;
      RAGE.Server("cef::playerPanel:settings:aim:toggle", uuid, object.state);
    },
    onChange(uuid: number, progress: number) {
      RAGE.Server("cef::playerPanel:settings:aim:progress", uuid, progress);
    },
    scrollList(side: string, uuid: number) {
      const object = this.getSettingsData.aim.find((item) => item.uuid == uuid);

      if (!object) return;

      let selected = object.selected;


      if (selected == undefined) return

      if (object.list == undefined) return

      if (side == 'left') {
        if (selected - 1 < 0) {
          selected = object.list.length - 1;
        } else {
          selected -= 1;
        }
      } else {
        if (selected + 1 < object.list.length) {
          selected += 1;
        } else {
          selected = 0;
        }
      }

      object.selected = selected;

      console.log(uuid, object.selected);
      RAGE.Server("cef::playerPanel:settings:aim:scroll", uuid, object.selected);
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Aim.module.scss';
</style>
