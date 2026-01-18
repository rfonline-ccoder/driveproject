<template>
  <div class="header">
    <div class="left">
      <img class="canister" src="./assets/images/canister.png" alt="">
      <div class="text">
        <div class="title">АЗС <span class="title-add">СТАНЦИЯ</span></div>
        <div class="description">Заполни полный бак своей лошадке</div>
      </div>
    </div>
    <div class="right">
      <div class="balance">
        <span class="balance-title">
          Баланс:
        </span>
        <span class="balance-value">
          ${{ getCash }}
        </span>
      </div>
      <div class="close">
        <span class="close-text">Закрыть</span>
        <div class="close-button" @click="close()">
          <img class="close-button-icon" src="./assets/images/svg/close.svg" alt="">
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';

export default defineComponent({
  name: 'GasStation-Header',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    getCash(): number {
      return window.store.state.globalStore.money
    }
  },
  methods: {
    close(){
      this.$emit('close');
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Header.module.scss';
</style>
