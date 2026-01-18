<template>
  <div class="menu">
    <div class="link"
      :class="['link-' + item.img, { 'link-active-info': page == 0 && item.page == 0 }, { 'link-active-parents': page == 1 && item.page == 1 }, { 'link-active-appearance': page == 2 && item.page == 2 }]"
      v-for="(item, index) in link" :key="index" @click="setPage(item.page)">
      <div class="link-img">
        <Icon :name="item.img" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Icon from './assets/images/icon/Icon.vue';

export default defineComponent({
  name: 'CCMenu',
  props: {
    page: {
      type: Number,
      required: true,
    },
  },
  components: {
    Icon
  },
  data() {
    return {
      link: [
        {
          page: 0,
          img: 'info',
        },
        {
          page: 1,
          img: 'parents',
        },
        {
          page: 2,
          img: 'appearance',
        },
      ]
    }
  },
  computed: {
  },
  methods: {
    setPage(page: number) {
      this.$emit('set-page', page)
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Menu.module.scss';
</style>