<template>
  <div class="currency">
    <div class="search">
      <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
      <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
    </div>
    <div class="list">
      <Item v-for="(it, index) in this.getFilteredItems" :key="index" :discount="it?.discount" :name="it?.name"
        :price="it?.price" :image="it.img" @click="this.action(it)" />
    </div>
  </div>
</template>

<script>
import "./style.scss";
import Item from "../boxs/currency/item.vue";
import store from "@/store/index"

export default {
  name: 'PanelMenuCurrency',
  components: { Item },

  data() {
    return {
      filter: "",
      selectedCase: null,
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredItems() {
      const filterLowerCase = this.filter.toLowerCase();

      return this.getPlayerData.currency.filter((el) => {
        if (!filterLowerCase) {
          return true;
        }

        return el?.name?.toLowerCase().includes(filterLowerCase);
      });
    },
  },
  methods: {
    action(item) {
      let data = {
        itemType: 'currency',
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.img,
        rarity: item.rarity,
        add: item.gender,
        discount: item.discount,
      }

      this.$emit('action', data);
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
