<template>
  <div class="modal" :class="{ 'show': show }">
    <div class="inner">
      <div class="title">Приобрести опыт</div>
      <div class="description">
        Вы можете приобрести любое количество опыта, которое вам нужно для прокачки вашего боевого пропуска.
      </div>
      <div class="info">
        <div class="box">
          <img class="box-icon" src="./assets/images/svg/coin.svg" alt="">
          <input class="box-input" v-model="numberValue" @input="checkMaxLength()" placeholder="Введите сумму"
            type="number">
        </div>
        <div class="box">
          <img class="box-icon" src="./assets/images/svg/exp.svg" alt="">
          {{ Number(numberValue) * 2 }}
        </div>
      </div>
      <div class="buttons">
        <div class="button buy" @click="buy()">
          {{ numberValue.length == 0 ? 0 : numberValue }}
          <img class="button-icon" src="./assets/images/svg/coin.svg" alt="">
        </div>
        <div class="button" @click="close()">
          Отмена
        </div>
      </div>
      <div class="close" @click="close()">
        <img class="close-icon" src="./assets/images/svg/close.svg" alt="">
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';
// import store from "@/store/index"

export default defineComponent({
  name: 'BPModal',
  props: {
    show: Boolean
  },
  components: {
  },
  data() {
    return {
      numberValue: '',
    }
  },
  computed: {
  },
  methods: {
    checkMaxLength() {
      const maxLength = 10; // Установите максимальное количество символов
      console.log(String(this.numberValue).length, maxLength);
      if (String(this.numberValue).length > maxLength) {
        this.numberValue = String(this.numberValue).slice(0, maxLength); // Обрезаем до maxLength
      }
    },
    close() {
      this.$emit('close');
    },
    buy() {
      RAGE.Server("cef::playerPanel:battlePass:buyExp", this.numberValue);
      this.close();
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Modal.module.scss';
</style>
