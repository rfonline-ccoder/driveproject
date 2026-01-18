<template>
  <div class="weapon" v-show="Weapon">
    <div class="current">{{ Weapon.current }}</div>
    <img class="ammo" src="./assets/images/svg/ammo.svg" alt="">
    <div class="max">{{ Weapon.max }}</div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Weapon_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HWeapon',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setWeapon', (weapon: Weapon_Type) => {
      store.commit('setWeapon', weapon);
    });
  },
  computed: {
    Weapon() {
      return store.getters.weapon
    },
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Weapon.module.scss';
</style>
