<template>
  <div class="item-wrapper">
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

export default {
  name: 'PanelMenuItem',
  components: {
  },
  computed: {},
  props: {
    name: String,
    price: Number,
    image: String,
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