<template>
  <div class="quest" v-if="Quest">
    <span class="title">{{ Quest.title }}</span>
    <div class="text">{{ Quest.text }}</div>
    <div class="reward">
      <span class="reward-text">{{ Quest.reward }}</span>
      <img class="reward-img" src="./assets/images/svg/reward.svg" alt="">
    </div>
    <img class="back" src="./assets/images/svg/back.svg" alt="">
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Quest_Type } from '@/typings/typings';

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
  computed: {
    Quest() {
      return store.getters.quest
    },
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setQuest', (quest: Quest_Type) => {
      store.commit('setQuest', quest);
    });
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Quest.module.scss';
</style>
