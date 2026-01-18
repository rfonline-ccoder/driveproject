<template>
  <div class="menu">
    <div class="list">
      <div class="box" :class="{ 'active': page == item.page }" v-for="(item, index) in link" :key="index"
        @click="action(item.page)">
        {{ item.text }}
      </div>
    </div>
    <div class="list">
      <div class="box">
        <span>{{ FreeExp.exp }}</span>
        <img class="expYellow" src="./assets/images/svg/expYellow.svg" alt="">
        <span class="gray">через</span>
        <span>{{ FreeExp.time }}</span>
        <span class="gray">мин</span>
      </div>
      <div class="box" @click="openModal()">
        <img class="expWhite" src="./assets/images/svg/expWhite.svg" alt="">
        <span>Купить опыт</span>
      </div>
      <div class="box active">
        Приобрести пропуск
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"

export default defineComponent({
  name: 'BPMenu',
  props: {
    page: Number
  },
  components: {
  },
  data() {
    return {
      link: [
        {
          page: 1,
          text: 'Главная'
        },
        {
          page: 2,
          text: 'Задания'
        },
        {
          page: 3,
          text: 'Рейтинг'
        },
      ]
    }
  },
  computed: {
    FreeExp() {
      return store.getters.getBattlePassData.freeExp
    }
  },
  methods: {
    action(page: number) {
      this.$emit('link', page)
    },
    openModal() {
      this.$emit('open-modal');
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Menu.module.scss';
</style>
