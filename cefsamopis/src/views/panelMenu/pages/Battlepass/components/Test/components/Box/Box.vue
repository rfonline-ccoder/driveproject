<template>
  <div class="default" @click="action()">
    <div class="standart" v-if="item[type].type == 'standart'">
      <img class="take" v-if="item[type].take" src="./assets/images/svg/take.svg" alt="">
      <img class="img" :src="require(`./assets/images/items/${item[type].img}.png`)" alt="">
      <div class="count">
        {{ item[type].count }}
      </div>
      <div class="text">
        {{ item[type].text }}
      </div>
    </div>
    <div class="multi" v-if="item[type].type == 'multi'">
      <div class="standart mini" @click="actionMulti(item)" v-for="(item, index) in item[type].awards" :key="index">
        <img class="take" v-if="item.take" src="./assets/images/svg/take.svg" alt="">
        <img class="img" :src="require(`./assets/images/items/${item.img}.png`)" alt="">
        <div class="count">
          {{ item.count }}
        </div>
        <div class="text">
          {{ item.text }}
        </div>
      </div>
    </div>
    <img class="zero" v-if="item[type].type == 'zero'" src="./assets/images/svg/zero.svg" alt="">
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
// import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'BPBox',
  props: {
    item: {
      type: Object,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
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
    action() {
      if (this.item[this.type].type == 'zero' || this.item[this.type].type == 'multi') return;

      RAGE.Server("cef::playerPanel:battlePass:takeAward:standart", this.item.lvl, this.type);
    },
    actionMulti(item) {
      RAGE.Server("cef::playerPanel:battlePass:takeAward:multi", this.item.lvl, this.type, item.id);
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Box.module.scss';
</style>
