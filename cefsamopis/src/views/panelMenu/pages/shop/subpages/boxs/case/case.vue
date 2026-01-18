<template>
  <div class="case-wrapper">
    <div class="count">
      У вас: <span> {{ this.count }}</span>
    </div>
    <div class="img">
      <img :src="image" alt="" />
    </div>
    <div class="footer">
      <div class="name">
        {{ this.name }}
      </div>
      <div class="price">
        {{ this.price }}
        <img class="price-img" src="./assets/coin.svg" alt="">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PanelMenuCase',
  components: {},
  computed: {},
  props: {
    id: Number,
    count: Number,
    name: String,
    price: Number,
    image: String,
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