<template>
  <div class="list">
    <div class="header">
      <div class="block">Имя Фамилия</div>
      <div class="block">Статик</div>
      <div class="block">Family</div>
      <div class="block">Уровень</div>
      <div class="block">ID</div>
      <div class="block">Фракция</div>
      <div class="block">Текущая сесия</div>
    </div>
    <div class="line"></div>
    <div class="players">
      <div class="player" v-for="(item, index) in list" :key="index">
        <div class="block name">{{ item.Name }}</div>
        <div class="block static">{{ item.StaticId }}</div>
        <div class="block family">{{ item.Family }}</div>
        <div class="block lvl">{{ item.Lvl }}</div>
        <div class="block id">{{ item.Id }}</div>
        <div class="block fraction">{{ item.Fraction === "undefined" ||  item.Fraction === undefined ? 'Нету' : item.Fraction }}</div>
        <div class="block session">{{ item.Session }} мин.</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Player_Type } from '@/views/listPlayer/store';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ListPlayer-List',
  props: {
    list: {
      type: Array as () => Player_Type[],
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
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/List.module.scss';
</style>
