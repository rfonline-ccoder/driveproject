<template>
  <div></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';
import { Kill_Type } from './store';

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

    window.mp.events.add('server::killList:list', (list: Kill_Type[]) => {
      store.commit('setKillerList', list);
    });
  },
  computed: {
  },
  methods: {
  }
});
</script>
