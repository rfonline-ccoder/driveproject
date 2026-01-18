<template>
  <div class="header">
    <div class="left">
      <div class="title">
        <img class="img" src="./assets/images/svg/header.svg" alt="">
        <div class="title-text">Список игроков</div>
      </div>
      <div class="description">Список игроков для администрации</div>
    </div>
    <div class="find">
      <input class="find-input" type="text" placeholder="Введите Имя Фамилию / Статик..." v-model="find">
    </div>
    <div class="sort" @click="showSort = !showSort">
      <span class="sort-text">Сортировать по</span>
      <img class="sort-img" src="./assets/images/svg/sort.svg" alt="">
      <div class="sort-add" v-if="showSort">
        <div class="sort-add-title">
          Категории
        </div>
        <div class="sort-add-box" :class="{ 'sort-add-box-selected': selected == index }" @click="selectSort(index)"
          v-for="(item, index) in sorts" :key="index">
          {{ item }}
        </div>
      </div>
    </div>
    <div class="close">
      <span class="close-text">Закрыть</span>
      <div class="close-button" @click="close()">
        <img class="close-button-icon" src="./assets/images/svg/close.svg" alt="">
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'ListPlayer-Header',
  props: {
    selected: Number,
    page: Number,
  },
  components: {
  },
  data() {
    return {
      showSort: false,
      find: '',
      sorts: ['Уровню', 'Статику', 'Фракции', 'От А - Я', 'От Я - А', 'ID', 'Сесии']
    }
  },
  computed: {
  },
  methods: {
    selectSort(index: number) {
      this.$emit('selectSort', index)
    },
    close() {
      RAGE.Client("client.playerList.close");
    }
  },
  watch: {
    find: {
      handler(value) {
        this.$emit('updateFind', value);
      },
      deep: true
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Header.module.scss';
</style>
