<template>
  <div class="gasStation">
    <div class="inner">
      <Header @close="close" />
      <Main :adds="adds.result" @actionPay="actionPay" />
      <Add @updateAdd="updateAdd" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';
import Header from '@/components/gasStation/header/Header.vue';
import Main from '@/components/gasStation/main/Main.vue';
import Add from '@/components/gasStation/add/Add.vue';
import store from '@/store';
import { Fuel_Type } from './store';

export default defineComponent({
  name: 'VGasStation',
  components: {
    Header,
    Main,
    Add
  },

  data() {
    return {
      adds: {
        battery: 0,
        
        canister: 0,

        repairKit: 0,
        
        result: 0,
      },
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
  },
  
  mounted() {
    document.addEventListener("keyup", this.keyUp);
  },

  onUnmounted() {
    document.removeEventListener("keyup", this.keyUp);
  },

  methods: {
    keyUp(event) {
      if (window.router.currentRoute._rawValue.fullPath !== '/gasStation') return;

      switch(event.keyCode) {
        case 27:
          this.close();
          return;
      }
    },

    updateAdd(adds) {
      this.adds = adds;
    },

    close() {
      RAGE.Client("client.business.petrol.close");
    },

    actionPay(result: number) {
      if (!this.getPay) return;

      if (result == 0) return;

      const fuelType = this.getFuels.find((item: Fuel_Type) => item.id == this.getFuel);

      const newAdds = {
        99: this.adds.repairKit,
        16: this.adds.battery,
        168: this.adds.canister,
      };

      RAGE.Server("server.business.petrol.buy.gas", fuelType ? fuelType.type : null, this.getLiter, this.getPay, JSON.stringify(newAdds), result);

      store.commit('setGasStationFuel', -1);
      store.commit('setGasStationLiter', 0);
      store.commit('setGasStationPay', null);

      this.close();
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/GasStation.module.scss';
</style>
