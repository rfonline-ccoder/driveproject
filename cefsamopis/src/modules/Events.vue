<template>
  <div>
    <EventsPanelMenu />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import EventsPanelMenu from '@/views/panelMenu/Events.vue';

export default defineComponent({
  name: 'EventsModule',
  props: {
  },
  components: {
    EventsPanelMenu
  },
  data() {
    return {
    }
  },
  computed: {
  },
  methods: {
  }
});
</script>