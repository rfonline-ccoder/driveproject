<template>
  <div class="item-wrapper" :class="`rarity-${this.rarity}`">
    <div class="engineType">
      <Icon :name="engineType ? 'electro' : 'tank'" />
    </div>
    <div class="discount" v-if="discount">
      {{ this.discount }}%
    </div>
    <div class="discountNumber" v-if="discount">
      {{ this.price.toLocaleString() }}
    </div>
    <div class="img">
      <img :src="image" alt="" />
    </div>
    <div class="footer">
      <div class="name">
        {{ this.name }}
      </div>
      <div class="price">
        {{ (this.price * (!this.discount ? 1 : this.discount / 100)).toLocaleString()
        }}
        <img class="price-img" src="./assets/coin.svg" alt="">
      </div>
    </div>
  </div>
</template>

<script>
import Icon from './assets/icon/Icon.vue'

export default {
  name: 'PanelMenuItem',
  components: {
    Icon
  },
  computed: {},
  props: {
    name: String,
    price: Number,
    image: String,
    rarity: String,
    engineType: Number,
    discount: Number
  },

  data() {
    return {};
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>