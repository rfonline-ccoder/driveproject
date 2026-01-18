<template>
  <div class="animations">
    <div class="filter">
      <div class="search">
        <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
        <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
      </div>
    </div>
    <div class="list">
      <Item v-for="(it, index) in this.getFilteredItems" :key="index" :name="it?.name" :price="it?.price"
        :image="it.img" :discount="it?.discount" @click="this.action(it)" />
    </div>
  </div>
</template>

<script>
import Item from "../boxs/animation/item.vue";
import store from "@/store/index"

export default {
  name: 'PanelMenuAnimations',
  components: { Item },
  data() {
    return {
      filter: "",
      tankTypeFilter: 0,
      sortPrice: 0,
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredItems() {
      let array = this.getPlayerData.animations;

      array = array.sort((a, b) => {
        // Затем сортируем по цене
        if (this.sortPrice != null) {
          const priceComparison = parseFloat(b.price) - parseFloat(a.price); // По убыванию
          return this.sortPrice === 0 ? priceComparison : -priceComparison; // Обратный порядок для сортировки по возрастанию
        }

        return 0; // Если ничего не сортируем, возвращаем 0
      });

      array = array.filter((item) => item?.name?.toLowerCase().includes(this.filter.toLowerCase()));

      return array
    },
  },
  methods: {
    action(item) {
      let data = {
        itemType: 'animation',
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.img,
        rarity: item.rarity,
        add: item.gender,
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