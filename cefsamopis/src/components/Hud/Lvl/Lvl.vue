<template>
  <div class="lvl" v-if="Lvl">
    <div class="inner">
      <div class="title">ПОВЫШЕНИЕ УРОВНЯ</div>
      <div class="count">
        <div class="box">
          <div class="box-inner">
            {{ Lvl.current }}
          </div>
        </div>
        <div class="sticks">
          <div class="stick"
            :style="`background: ${calculateFilledBars(Lvl.exp.current, Lvl.exp.need, 22) >= item ? '#45EFEF' : 'rgba(0, 0, 0, 0.47)'}`"
            v-for="(item, index) in 22" :key="index"></div>
        </div>
        <div class="box next">
          <div class="box-inner">
            {{ Lvl.current + 1 }}
          </div>
        </div>
      </div>
      <div class="exp">
        <span class="current">{{ Lvl.exp.current }} xp</span>
        <span class="max">/ {{ Lvl.exp.need }} xp</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Lvl_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HLvl',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    Lvl() {
      return store.getters.lvl
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setLvl', (lvl: Lvl_Type) => {
      store.commit('setLvl', lvl);
    });
  },
  methods: {
    calculateFilledBars(currentExperience: number, maxExperience: number, totalBars: number) {
      // Вычисляем процент заполенности
      const percentage = (currentExperience / maxExperience) * 100;

      // Вычисляем количество заполненных полосок
      const filledBars = Math.round((percentage / 100) * totalBars);

      return filledBars;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Lvl.module.scss';
</style>
