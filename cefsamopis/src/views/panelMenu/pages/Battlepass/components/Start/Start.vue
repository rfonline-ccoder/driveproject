<template>
  <div class="start">
    <Header />
    <div class="list">
      <div class="box">
        <div class="top">
          <div class="header">Cтартовый пропуск</div>
          <div class="text">
            <span>
              Возможность получить обычные награды из верхней ленты за очки опыта.
            </span>
            <span>
              Доступ к премиум-наградам из нижней ленты можн купить в любое время.
            </span>
          </div>
        </div>
        <div class="button" @click="free()">
          Начать бесплатно
        </div>
      </div>
      <div class="box premium">
        <img class="img" src="./assets/images/premium.png" alt="">
        <div class="top">
          <div class="header">Премиальный пропуск</div>
          <div class="text">
            <span>
              Возможность получить обычные награды из верхней ленты за очки опыта.
            </span>
            <span>
              Доступ к премиум-наградам из нижней ленты можн купить в любое время.
            </span>
          </div>
        </div>
        <div class="button">
          Купить за 2000
          <img src="./assets/images/svg/coin.svg" alt="">
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Header from '../global/header/Header.vue';
// import store from "@/store/index"

export default defineComponent({
  name: 'BPStart',
  props: {
  },
  components: {
    Header
  },
  data() {
    return {
    }
  },
  computed: {
  },
  methods: {
    free() {
      this.$emit('free')
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Start.module.scss';
</style>
