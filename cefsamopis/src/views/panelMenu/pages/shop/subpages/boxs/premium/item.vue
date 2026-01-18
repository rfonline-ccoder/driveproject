<template>
  <div class="item-wrapper">
    <div class="img">
      <img :src="image" alt="" />
    </div>
    <div class="footer">
      <div class="name">
        {{ this.name }}
      </div>
      <div class="price">
        {{ this.price.toLocaleString() }}
        <img class="price-img" src="./assets/coin.svg" alt="">
      </div>
    </div>
    <div class="buy" @click="buy()">Купить</div>
    <div class="advantages">
      <div class="advantages">
        <div class="advantages-box" v-for="(item, index) in advantages" :key="index">
          <span class="advantages-box-text">{{ item }}</span>
        </div>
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
    id: Number,
    name: String,
    price: Number,
    image: String,
    advantages: Array
  },

  data() {
    return {};
  },
  methods: {
    buy() {
      this.$emit('buy', this.id)
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>