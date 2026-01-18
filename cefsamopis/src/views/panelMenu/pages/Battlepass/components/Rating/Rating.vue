<template>
  <div class="rating">
    <div class="list">
      <div class="header">
        <div :class="`header-box header-box-${item.type}`" v-for="(item, index) in header" :key="index">
          {{ item.text }}
        </div>
      </div>
      <div class="players">
        <div class="box" v-for="(item, index) in Rating" :key="index">
          <div class="box-position">
            <img class="box-position-state" :src="require(`./assets/images/svg/state-${item.position.state}.svg`)"
              alt="">
            {{ item.position.value }}
          </div>
          <div class="box-name">
            {{ item.name }}
          </div>
          <div class="box-id">
            {{ item.id }}
          </div>
          <div class="box-lvl">
            {{ item.lvl }}
          </div>
          <div class="box-lvlPass">
            {{ item.lvlPass }}
          </div>
          <div class="box-quests">
            {{ item.quests }}
          </div>
        </div>
      </div>
    </div>
    <div class="banner">
      <img class="mercedes" src="./assets/images/mercedes.png" alt="">
      <img class="boss" src="./assets/images/boss.png" alt="">
      <div class="banner-header">
        <div class="title">Mercedes</div>
        <div class="description">E-Class Hire</div>
      </div>
      <div class="banner-text">
        Эсклюзивно только занившим первые три места
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"

export default defineComponent({
  name: 'BPRating',
  props: {
  },
  components: {
  },
  data() {
    return {
      header: [
        {
          text: '№',
          type: 'position'
        },
        {
          text: 'Имя Фамилия',
          type: 'name'
        },
        {
          text: 'ID',
          type: 'id'
        },
        {
          text: 'Уровень',
          type: 'lvl'
        },
        {
          text: 'Уровень пропуска',
          type: 'lvlPass'
        },
        {
          text: 'Заданий',
          type: 'quests'
        },
      ],
    }
  },
  computed: {
    Rating() {
      return store.getters.getBattlePassData.rating
    },
  },
  methods: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Rating.module.scss';
</style>
