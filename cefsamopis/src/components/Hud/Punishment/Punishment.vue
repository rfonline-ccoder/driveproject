<template>
  <div class="punishment" v-if="Punishment">
    <div class="textBlock">
      <div class="textBlock-title">Админ</div>
      <div class="textBlock-text">{{ Punishment.admin }}</div>
      <div class="line"></div>
    </div>
    <div class="textBlock">
      <div class="textBlock-title">Причина</div>
      <div class="textBlock-text">{{ Punishment.reason }}</div>
      <div class="line"></div>
    </div>
    <div class="timeBlock">
      <div class="timeBlock-title">Осталось:</div>
      <div class="timeBlock-times">
        <div class="timeBlock-time" v-for="(item, index) in secondsToDHMS(Punishment.time)" :key="index">
          <span class="timeBlock-time-value">{{ item.time }}</span>
          <span class="timeBlock-time-text">{{ item.text }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Punishment_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HPunishment',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    Punishment() {
      return store.getters.punishment
    },
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setPunishment', (punishment: Punishment_Type) => {
      store.commit('setPunishment', punishment);
    });
  },
  methods: {
    secondsToDHMS(seconds: number) {
      const days = Math.floor(seconds / 86400);
      seconds %= 86400;
      const hours = Math.floor(seconds / 3600);
      seconds %= 3600;
      const minutes = Math.floor(seconds / 60);
      seconds %= 60;

      return [{ time: days, text: 'дней' }, { time: hours, text: 'час' }, { time: minutes, text: 'мин' }, { time: seconds, text: 'сек' }];
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Punishment.module.scss';
</style>
