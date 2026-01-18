<template>
  <div class="clothes">
    <div class="filter">
      <div class="genders">
        <div class="genders-box gender-male" :class="{ 'genders-box-active': this.genderFilter == 'male' }"
          @click="selectGender('male')">
          <Icon :name="'male'" />
        </div>
        <div class="genders-box gender-female" :class="{ 'genders-box-active': this.genderFilter == 'female' }"
          @click="selectGender('female')">
          <Icon :name="'female'" />
        </div>
      </div>
      <div class="search">
        <img class="search-img" src="../../../../assets/shop/search.svg" alt="">
        <input class="search-input" type="text" v-model="this.filter" placeholder="Поиск">
      </div>
    </div>
    <div class="list">
      <Item v-for="(it, index) in this.getFilteredItems" :key="index" :name="it?.name" :price="it?.price"
        :image="it.img" :rarity="it?.rarity" :gender="it?.gender" :discount="it?.discount" @click="action(it)" />
    </div>
  </div>
</template>

<script>
import Item from "../boxs/clothes/item.vue";
import store from "@/store/index"
import Icon from './assets/icon/Icon.vue'

export default {
  name: 'PanelMenuClothes',
  components: { Item, Icon },
  data() {
    return {
      filter: "",
      genderFilter: 'male',
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getFilteredItems() {
      let array = this.getPlayerData.clothes;

      array = array.filter((item) => item?.name?.toLowerCase().includes(this.filter.toLowerCase()));

      array = array.filter((item) => item?.gender == this.genderFilter);

      return array
    },
  },
  methods: {
    action(item) {
      let data = {
        itemType: 'clothes',
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.img,
        rarity: item.rarity,
        add: item.gender,
        discount: item.discount
      }

      this.$emit('action', data);
    },
    selectGender(gender) {
      this.genderFilter = gender;
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>