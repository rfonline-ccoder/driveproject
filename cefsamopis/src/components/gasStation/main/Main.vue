<template>
  <div class="main">
    <div class="left">
      <div class="header">
        <div class="header-title">Заправка</div>
        <div class="header-description">Введите количество топлива, после оплатите вашу корзину</div>
      </div>
      <div class="liter">
        <div class="liter-controller" @click="changeLiter(false)">-</div>
        <div class="liter-value">{{ getLiter }}L</div>
        <div class="liter-controller" @click="changeLiter(true)">+</div>
      </div>
      <div class="pay">
        <div class="pay-box" :class="{ 'pay-box-selected': getPay == 'Cash' }" @click="selectPay('Cash')">Наличнымм
        </div>
        <div class="pay-box" :class="{ 'pay-box-selected': getPay == 'Bank' }" @click="selectPay('Bank')">Картой</div>
      </div>
      <div class="result">
        <div class="result-text">
          <span class="result-text-title">
            Стоимость:
          </span>
          <span class="result-text-description">
            ${{ Result }}
          </span>
        </div>
        <div class="result-pay" @click="actionPay()">
          Оплатить
        </div>
      </div>
    </div>
    <div class="right">
      <div class="header">
        <div class="header-title">Выберите тип топлива:</div>
        <div class="header-description">Перед началом заправки выберите подходящий тип топлива для машины</div>
      </div>
      <div class="container">
        <div class="box" @click="selectFuel(item.id)" :class="{ 'box-selected': getFuel == item.id }"
          v-for="(item, index) in getFuels" :key="index">
          <div class="box-type">
            {{ item.text }}
          </div>
          <div class="box-info">
            <span class="box-info-title">Информация о топливе:</span>
            <span class="box-info-class">Класс топлива: {{ item.class }}</span>
            <div class="box-info-price">
              <span class="box-info-price-number">${{ item.perLiter.toLocaleString() }}</span>
              <span class="box-info-price-text"> / За литр</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';

export default defineComponent({
  name: 'GasStation-Main',
  props: {
    adds: Number,
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    getLiter() {
      return store.getters.getLiter
    },
    getPay() {
      return store.getters.getPay
    },
    getFuel() {
      return store.getters.getFuel
    },
    getFuels() {
      return store.getters.getFuels
    },
    Result() {
      let result = 0;

      if (this.getLiter) {
        result += this.getLiter * this.PerLiter;
      }

      if (this.adds) {
        result += this.adds;
      }

      return result
    },
    PerLiter() {
      let number = 0;

      if (this.getFuel != -1) {
        if (!this.getFuels) return 0

        const fuel = this.getFuels.find((item) => item.id == this.getFuel);

        if (!fuel) return 0;

        number = fuel?.perLiter;
      }

      return number
    }
  },
  methods: {
    selectFuel(id: number) {
      store.commit('setGasStationFuel', id);
    },
    changeLiter(state: boolean) {
      if (!this.PerLiter) return;

      if (this.getLiter == undefined) return;

      if (this.getLiter > 50000) return

      if (state) {
        store.commit('setGasStationLiter', this.getLiter + 1);
      } else {
        if (this.getLiter - 1 >= 0) {
          store.commit('setGasStationLiter', this.getLiter - 1);
        } else {
          store.commit('setGasStationLiter', 0);
        }
      }
    },
    selectPay(type: string) {
      store.commit('setGasStationPay', type);
    },
    actionPay() {
      this.$emit('actionPay', this.Result);
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Main.module.scss';
</style>
