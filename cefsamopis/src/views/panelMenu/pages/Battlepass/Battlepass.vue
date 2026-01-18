<template>
  <div class="battlepass">
    <img v-show="page == 0" class="back" src="./assets/images/background.png" alt="">
    <img v-show="page != 0" class="back" src="./assets/images/backgroundDefault.png" alt="">
    <div class="time">
      <img class="time-icon" src="./assets/images/svg/time.svg" alt="">
      До конца события {{ Ending }} дня
    </div>
    <Start v-if="page == 0" @free="link(1)" />
    <Menu v-if="page != 0" :page="page" @link="link" @open-modal="stateModal(true)" />
    <Main v-if="page == 1" />
    <Quest v-if="page == 2" />
    <Rating v-if="page == 3" />
    <Modal :show="modalShow" @close="stateModal(false)" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Start from './components/Start/Start.vue';
import Menu from './components/Menu/Menu.vue';
import Main from './components/Test/Main.vue';
import Quest from './components/Quest/Quest.vue';
import Rating from './components/Rating/Rating.vue';
import Modal from './components/Modal/Modal.vue';
import store from "@/store/index"

export default defineComponent({
  name: 'PMBattlepass',
  props: {
  },
  components: {
    Start,
    Menu,
    Main,
    Quest,
    Rating,
    Modal
  },
  data() {
    return {
      page: 0,
      modalShow: false,
    }
  },
  computed: {
    Ending() {
      return store.getters.getBattlePassData.ending
    },
  },
  methods: {
    link(page: number) {
      this.page = page;
    },
    stateModal(state: boolean) {
      this.modalShow = state;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Battlepass.module.scss';
</style>
