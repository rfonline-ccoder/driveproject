<template>
  <div class="quest">
    <div class="list">
      <div class="box" v-for="(item, index) in List" :key="index">
        <div class="award">
          {{ item.award }}
          <img class="award-img" src="./assets/images/svg/expYellow.svg" alt="">
        </div>
        <div class="header">
          <div class="title">{{ item.title }}</div>
          <div class="description">{{ item.description }}</div>
        </div>
        <div class="progress">
          <div class="progress-header">
            {{ item.progress.current }} <span class="progress-header-need">/ {{ item.progress.need }}</span>
          </div>
          <div class="line">
            <div class="line-inner"
              :style="`width: ${getPercentFromNumber(item.progress.current, item.progress.need)}%;`"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="unical">
      <div class="unical-update">
        <img class="unical-update-icon" src="./assets/images/svg/update.svg" alt="">
        Обновится через {{ Unical.update }} дней
      </div>
      <div class="unical-text">
        <div class="unical-text-title">{{ Unical.title }}</div>
        <div class="unical-text-description">{{ Unical.description }}</div>
      </div>
      <div class="unical-progress">
        <img class="circle" src="./assets/images/svg/circle.svg" alt="">
        <svg class="circle" width="59" height="59" viewBox="0 0 59 59" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="path-1-inside-1_111_521" fill="white">
            <path
              d="M29.4404 58.9999C21.618 58.9841 14.1221 55.8621 8.60122 50.3204C3.08032 44.7788 -0.0135305 37.2712 4.44206e-05 29.4488C0.0136194 21.6264 3.13351 14.1296 8.67361 8.60714C14.2137 3.08467 21.7204 -0.01132 29.5428 3.10584e-05C37.3652 0.0113821 44.8629 3.12914 50.3869 8.66767C55.911 14.2062 59.0091 21.712 59 29.5344C58.9909 37.3568 55.8752 44.8554 50.3383 50.381C44.8013 55.9066 37.2964 59.0069 29.474 59L29.4761 56.5941C36.6606 56.6004 43.5534 53.753 48.6388 48.678C53.7242 43.6031 56.5857 36.7161 56.5941 29.5316C56.6025 22.3471 53.757 15.4535 48.6835 10.3667C43.61 5.27983 36.7238 2.41635 29.5393 2.40592C22.3549 2.3955 15.4604 5.23899 10.3721 10.3111C5.28385 15.3832 2.4184 22.2685 2.40593 29.453C2.39347 36.6374 5.235 43.5327 10.3056 48.6224C15.3763 53.7121 22.2608 56.5795 29.4453 56.5941L29.4404 58.9999Z" />
          </mask>
          <path
            d="M29.4404 58.9999C21.618 58.9841 14.1221 55.8621 8.60122 50.3204C3.08032 44.7788 -0.0135305 37.2712 4.44206e-05 29.4488C0.0136194 21.6264 3.13351 14.1296 8.67361 8.60714C14.2137 3.08467 21.7204 -0.01132 29.5428 3.10584e-05C37.3652 0.0113821 44.8629 3.12914 50.3869 8.66767C55.911 14.2062 59.0091 21.712 59 29.5344C58.9909 37.3568 55.8752 44.8554 50.3383 50.381C44.8013 55.9066 37.2964 59.0069 29.474 59L29.4761 56.5941C36.6606 56.6004 43.5534 53.753 48.6388 48.678C53.7242 43.6031 56.5857 36.7161 56.5941 29.5316C56.6025 22.3471 53.757 15.4535 48.6835 10.3667C43.61 5.27983 36.7238 2.41635 29.5393 2.40592C22.3549 2.3955 15.4604 5.23899 10.3721 10.3111C5.28385 15.3832 2.4184 22.2685 2.40593 29.453C2.39347 36.6374 5.235 43.5327 10.3056 48.6224C15.3763 53.7121 22.2608 56.5795 29.4453 56.5941L29.4404 58.9999Z"
            stroke="#E8B045" stroke-width="10" mask="url(#path-1-inside-1_111_521)"
            :stroke-dasharray="`${calculateCurrentWidthLine(Unical.progress.current, Unical.progress.need, 186)} 500`" />
        </svg>
        <div class="unical-progress-text">
          <div class="unical-progress-text-title">
            {{ Unical.progress.current }} <span class="unical-progress-text-title-need">/ {{ Unical.progress.need
              }}</span>
          </div>
          <div class="unical-progress-text-description">
            прогресс
          </div>
        </div>
      </div>
      <div class="unical-award">
        {{ Unical.award }}
        <img class="unical-award-icon" src="./assets/images/svg/expWhite.svg" alt="">
      </div>
      <img class="unical-sprunk" src="./assets/images/sprunk.png" alt="">
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"

export default defineComponent({
  name: 'BPQuest',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  computed: {
    List() {
      return store.getters.getBattlePassData.quests.list
    },
    Unical() {
      return store.getters.getBattlePassData.quests.unical
    },
  },
  methods: {
    getPercentFromNumber(current: number, max: number) {
      return Math.round((current / max) * 100)
    },
    calculateCurrentWidthLine(current: number, max: number, maxWidthLine: number) {
      const speedPercentage = (current / max) * 100;
      const currentWidthLine = (speedPercentage / 100) * maxWidthLine;
      return currentWidthLine;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Quest.module.scss';
</style>
