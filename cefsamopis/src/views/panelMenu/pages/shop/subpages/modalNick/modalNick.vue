<template>
  <div class="modalNick">
    <div class="inner">
      <div class="header">
        <span class="header-text">Смена ника</span>
        <div class="header-close" @click="close()">
          <img class="header-close-img" src="./assets/close.svg" alt="">
        </div>
      </div>
      <div class="text">С помощью данного предмета, вы можете изменить свой ник</div>
      <div class="nick">
        <input class="nick-input" type="text" placeholder="Введите новый ник" v-model="name">
      </div>
      <div class="btns">
        <div class="btns-box" @click="buy()">
          200
          <img class="btns-box-coin" src="./assets/coin.svg" alt="">
        </div>
        <div class="btns-box" @click="close()">Отмена</div>
      </div>
    </div>
  </div>
</template>

<script>
import RAGE from '@/modules/RAGE/rage';

export default {
  name: 'PanelMenuModalNick',
  props: {},
  components: {},
  data() {
    return {
      name: '',
    };
  },
  computed: {
  },
  methods: {
    buy() {
      if (this.name.length == 0) return;

      RAGE.Server("cef::playerPanel:shop:nick", this.name);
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