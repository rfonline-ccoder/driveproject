<template>
  <div class="vehicles">
    <div class="filter">
      <div class="engineType">
        <div class="engineType-box engineType-tank" :class="{ 'engineType-box-active': this.tankTypeFilter == 0 }"
          @click="selectTank(0)">
          <Icon :name="'tank'" />
        </div>
        <div class="engineType-box engineType-electro" :class="{ 'engineType-box-active': this.tankTypeFilter == 1 }"
          @click="selectTank(1)">
          <Icon :name="'electro'" />
        </div>
      </div>
      <div class="search">
        <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
        <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
      </div>
    </div>
    <div class="list">
      <Item v-for="(it, index) in this.getFilteredItems" :key="index" :name="it?.name" :price="it?.price"
        :image="it.img" :rarity="it?.rarity" :engineType="it?.engineType" :discount="it?.discount"
        @click="this.action(it)" />
    </div>
  </div>
</template>

<script>
import Item from "../boxs/vehicle/item.vue";
import store from "@/store/index"
import Icon from './assets/icon/Icon.vue'

export default {
  name: 'PanelMenuVehicles',
  components: { Item, Icon },
  data() {
    return {
      filter: "",
      tankTypeFilter: 0,
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredItems() {
      let array = this.getPlayerData.vehicles;

      array = array.filter((item) => item?.name?.toLowerCase().includes(this.filter.toLowerCase()));

      array = array.filter((item) => item?.engineType == this.tankTypeFilter);

      return array
    },
  },
  methods: {
    action(item) {
      let data = {
        itemType: 'vehicle',
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.img,
        rarity: item.rarity,
        add: item.engineType ? 'electro' : 'tank',
        discount: item.discount,
      }

      this.$emit('action', data);
    },
    selectTank(tank) {
      this.tankTypeFilter = tank;
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>