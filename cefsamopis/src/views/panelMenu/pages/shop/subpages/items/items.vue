<template>
  <div class="items">
    <div class="filter">
      <div class="search">
        <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
        <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
      </div>
    </div>
    <div class="list">
      <div class="item" v-for="(item, index) in this.getFilteredItems" :key="index">
        <div class="take">
          <div class="take-btn" @click="take(item.id)">
            Забрать
          </div>
        </div>
        <component :is="getComponentByCategory(item.category)" :image="item.img" :name="item.name" :price="item.price"
          :rarity="item.rarity" :engineType="item.engineType" :discount="item.discount" :count="item.count"
          :gender="item.gender" />
      </div>
    </div>
  </div>
</template>

<script>
import Animation from "../boxs/animation/item.vue";
import Case from "../boxs/case/case.vue";
import Clothes from "../boxs/clothes/item.vue";
import Currency from "../boxs/currency/item.vue";
import Personages from "../boxs/personages/item.vue";
import Vehicle from "../boxs/vehicle/item.vue";

import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default {
  name: 'PanelMenuItems',
  components: {
    Animation,
    Case,
    Clothes,
    Currency,
    Personages,
    Vehicle
  },
  data() {
    return {
      filter: "",
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredItems() {
      let array = this.getPlayerData.items;

      array = array.filter((item) => item?.name?.toLowerCase().includes(this.filter.toLowerCase()));

      return array
    },
  },
  methods: {
    take(id) {
      RAGE.Server("cef::playerPanel:shop:items:take", id);
    },
    getComponentByCategory(category) {
      switch (category) {
        case 'Animation':
          return Animation;
        case 'Personages':
          return Personages;
        case 'Vehicle':
          return Vehicle;
        case 'Currency':
          return Currency;
        case 'Clothes':
          return Clothes;
        case 'Case':
          return Case;
        default:
          return null; // Если категория не найдена, возвращаем null
      }
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>