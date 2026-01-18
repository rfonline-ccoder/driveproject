<template>
  <div class="auth">
    <Menu :page="page" @select-page="selectPage" />
    <Main :page="page" />
  </div>
</template>

<script lang="ts">
import Main from '@/components/Auth/Main/Main.vue';
import Menu from '@/components/Auth/Menu/Menu.vue';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'VAuth',
  components: {
    Menu,
    Main
  },
  data() {
    return {
      page: 1,
    }
  },
  computed: {
  },
  methods: {
    selectPage(page: number) {
      this.page = page;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Auth.module.scss';
</style>
