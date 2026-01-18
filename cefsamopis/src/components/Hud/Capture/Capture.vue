<template>
  <div class="capture" v-if="Capture">
    <div class="inner">
      <div class="box">
        <div class="name">{{ Capture.attack.name }}</div>
        <div class="score">
          <div class="score-inner">
            {{ Capture.attack.score }}
          </div>
        </div>
        <img class="skull" src="./assets/images/svg/skull.svg" alt="">
      </div>
      <div class="time">
        <span class="title">До конца захвата</span>
        <span class="number">{{ formatSecondsToMinutes(Capture.time) }}</span>
      </div>
      <div class="box commandTwo">
        <img class="skull" src="./assets/images/svg/skull.svg" alt="">
        <div class="score">
          <div class="score-inner">
            {{ Capture.defense.score }}
          </div>
        </div>
        <div class="name">{{ Capture.defense.name }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Capture_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HCapture',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    Capture() {
      return store.getters.capture
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setCapture', (capture: Capture_Type) => {
      store.commit('setCapture', capture);
    });
  },
  methods: {
    formatSecondsToMinutes(seconds: number) {
      const minutes = Math.floor(seconds / 60); // Получаем количество полных минут
      const remainingSeconds = seconds % 60; // Получаем оставшиеся секунды

      // Форматируем значение так, чтобы всегда было 2 цифры
      const formattedMinutes = String(minutes).padStart(2, '0');
      const formattedSeconds = String(remainingSeconds).padStart(2, '0');

      return `${formattedMinutes}:${formattedSeconds}`;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Capture.module.scss';
</style>
