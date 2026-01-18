<template>
  <div></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';
import { Fuel_Type } from './store';

export default defineComponent({
  name: 'EventsGasStation',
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

    window.mp.events.add('server::gasStation:fuels', (fuels: Fuel_Type[]) => {
      store.commit('setGasStationFuels', fuels);
    });
  },
  computed: {
  },
  methods: {
  }
});
</script>
