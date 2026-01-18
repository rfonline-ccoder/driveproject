<template>
  <div class="hud" v-show="show">
    <Header />
    <Weapon />
    <Quest />
    <Interect />
    <Lvl />
    <Capture />
    <Chat />
    <MapInfo />
    <Hint />
    <Punishment />
    <Speedometer />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Header from '@/components/Hud/Header/Header.vue';
import Weapon from '@/components/Hud/Weapon/Weapon.vue';
import Quest from '@/components/Hud/Quest/Quest.vue';
import Interect from '@/components/Hud/Interect/Interect.vue';
import Lvl from '@/components/Hud/Lvl/Lvl.vue';
import Capture from '@/components/Hud/Capture/Capture.vue';
import Chat from '@/components/Hud/Chat/Chat.vue';
import MapInfo from '@/components/Hud/MapInfo/MapInfo.vue';
import Hint from '@/components/Hud/Hint/Hint.vue';
import Punishment from '@/components/Hud/Punishment/Punishment.vue';
import Speedometer from '@/components/Hud/Speedometer/Speedometer.vue';

import store from '@/store';

export default defineComponent({
  name: 'VHud',
  components: {
    Header,
    Weapon,
    Quest,
    Interect,
    Lvl,
    Capture,
    Chat,
    MapInfo,
    Hint,
    Punishment,
    Speedometer
  },
  data() {
    return {
      show: false,
    }
  },
  created() {
    if (!window.mp) return
    // Обработчик события для RageMP
    window.mp.events.add('server::hud:visible', (state: boolean) => {
      store.commit('setShow', state);
    });
  },
});
</script>

<style lang="scss" scoped>
@import './assets/style/Hud.module.scss';
</style>
