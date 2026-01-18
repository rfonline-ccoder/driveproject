<template>
  <div class="cases">
    <div class="search">
      <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
      <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
    </div>
    <div class="list">
      <Case v-for="(it, index) in this.getFilteredCases" :id="it?.id" :key="index" :count="it?.count" :name="it?.name"
        :price="it?.price" :image="it.img" @click="this.selectCase(it)" />
    </div>
  </div>
</template>

<script>
import "./style.scss";
import Case from "../boxs/case/case.vue";
import store from "@/store/index"

export default {
  name: 'PanelMenuCases',
  components: { Case },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredCases() {
      const filterLowerCase = this.filter.toLowerCase();

      return this.getPlayerData.cases.filter((el) => {
        if (!filterLowerCase) {
          return true;
        }

        return el?.name?.toLowerCase().includes(filterLowerCase);
      });
    },
  },
  data() {
    return {
      filter: "",
      selectedCase: null,
    };
  },
  methods: {
    selectCase(val) {
      this.selectedCase = val;
      this.$router.push({
        path: "/playerpanel/caseopen/" + this.selectedCase.id,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
