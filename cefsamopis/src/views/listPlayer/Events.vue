<template>
  <div></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';
import { Player_Type } from './store';

export default defineComponent({
  name: 'EventsRentCar',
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

    window.mp.events.add('server::listPlayer:list', (list: Player_Type[]) => {
      store.commit('setListPlayer', list);
    });
  },
  computed: {
  },
  methods: {
  }
});
</script>
