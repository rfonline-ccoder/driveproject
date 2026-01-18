<template>
  <div class="startPack">
    <div class="list">
      <Item v-for="(it, index) in this.getFilteredItems" :key="index" :id="it?.id" :name="it?.name" :price="it?.price"
        :image="it.img" :advantages="it?.advantages" @buy="buy" />
    </div>
  </div>
</template>

<script>
import Item from "../boxs/startPack/item.vue";
import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default {
  name: 'PanelMenuStartPack',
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
      let array = this.getPlayerData.startPack;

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
    buy(id) {
      RAGE.Server("cef::playerPanel:shop:startPack:buy", id);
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