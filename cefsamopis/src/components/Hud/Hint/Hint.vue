<template>
  <div class="hints" v-if="show">
    <div class="hint" v-for="(hint, index) in hints" :key="index">
      <img :class="`hint-img-${hint.img}`" :src="require(`./assets/images/svg/${hint.img}.svg`)" alt="">
      <span class="hint-text">
        {{ hint.text }}
      </span>
      <div class="hint-key" :class="{ 'inventoryCircle': hint.img == 'inventory' }">
        <img class="addCircle" v-if="hint.img == 'inventory'" src="./assets/images/svg/inventoryCircle.svg" alt="">
        <span>
          {{ hint.key }}
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
// import store from "@/store/index"

export default defineComponent({
  name: 'HHints',
  props: {
  },
  components: {
  },
  data() {
    return {
      show: true,
      hints: [
        {
          img: 'phone',
          text: 'Телефон',
          key: 'F',
        },
        {
          img: 'inventory',
          text: 'Инвентарь',
          key: 'Tab',
        },
        {
          img: 'cursor',
          text: 'Курсор',
          key: '-',
        },
        {
          img: 'voice',
          text: 'Микрофон',
          key: 'N',
        },
        {
          img: 'radio',
          text: 'Рация',
          key: 'V',
        },
      ],
    }
  },
  computed: {
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Hint.module.scss';
</style>
