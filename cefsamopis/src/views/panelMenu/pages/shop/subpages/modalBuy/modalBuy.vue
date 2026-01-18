<template>
  <div class="modalBuy">
    <div class="inner">
      <div class="header">
        <span class="header-text">Приобрести предмет</span>
        <div class="header-close" @click="close()">
          <img class="header-close-img" src="./assets/close.svg" alt="">
        </div>
      </div>
      <div class="item" :class="`${rarity ? `rarity-${rarity}` : ''}`">
        <img class="item-img" :src="image" alt="" />
        <div class="item-add" v-if="add">
          <img class="item-add-img" :src="require(`./assets/${add}.svg`)" alt="">
        </div>
      </div>
      <div class="info">
        <div class="name">{{ text }}</div>
        <div class="price">
          <div class="discount" v-if="discount">
            {{ discount }}%
          </div>
          <div class="text">
            <span class="text-value">{{ (this.price * (!this.discount ? 1 : this.discount / 100)).toLocaleString()
              }}</span>
            <img class="text-coin" src="./assets/coin.svg" alt="">
          </div>
          <div class="discountNumber" v-if="discount">
            {{ this.price }}
          </div>
        </div>
      </div>
      <div class="btns">
        <div class="btns-box" @click="buy()">Купить</div>
        <div class="btns-box" @click="close()">Отмена</div>
      </div>
    </div>
  </div>
</template>

<script>
import RAGE from '@/modules/RAGE/rage';

export default {
  name: 'PanelMenuModalBuy',
  props: {
    itemType: String,
    id: Number,
    discount: Number,
    text: String,
    price: Number,
    add: String,
    rarity: String,
    image: String,
  },
  components: {},
  data() {
    return {
    };
  },
  computed: {
  },
  methods: {
    buy(){
      RAGE.Server("cef::playerPanel:shop:buy", this.id, this.itemType);
      this.close()
    },
    close() {
      this.$emit('close');
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>