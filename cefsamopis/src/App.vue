<template>
  <router-view v-slot="{ Component }">
    <transition :name="'fade'">
      <component :is="Component" /> 
    </transition>
  </router-view>
  <Hud />
  <Events />
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Hud from './views/Hud/Hud.vue';
import Events from './modules/Events.vue';

export default defineComponent({
  name: 'App',
  components: {
    Hud,
    Events
  },
  methods: {
    goTo(path: string) {
      if (window.router) {
        window.router.push(path);
      }
    }
  },
  created() {
    if (!window.mp) return
    // Обработчик события для RageMP
    window.mp.events.add('server::setRouter', ({ path }: { path: string }) => {
      this.goTo(path);
    });
  },
});
</script>

<style lang="scss">
@import url('./assets/css/global.scss');
@import url('./assets/css/fonts.scss');

body {
  overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
