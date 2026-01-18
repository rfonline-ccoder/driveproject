<template>
  <div class="caseopen-wrapper">
    <div class="info" v-if="!isRoll">
      <div class="left">
        <div class="count">
          У вас: <span class="count-number">{{ this.case?.count }}</span>
        </div>
        <div class="name">
          {{ this.case?.name }}
        </div>
        <div class="buy" @click="buyCase()">
          <span class="buy-text">Купить за {{ this.case?.price }}</span>
          <img class="buy-img" src="./assets/coin.svg" alt="">
        </div>
      </div>
      <div class="image">
        <img :src="this.case?.img" alt="" />
      </div>
      <div class="right">
        <div class="btns">
          <div class="btns-box" @click="action(0)">Открыть кейс</div>
          <div class="btns-box" @click="action(1)">Открыть быстро</div>
        </div>
      </div>
    </div>
    <div class="Roll-pos" v-if="finish == null && isRoll">
      <img class="Roll-arrow" src="./assets/arrow.svg" alt="arrow">
      <img class="Roll-arrow Roll-arrow-botton" src="./assets/arrow.svg" alt="arrow">
      <div class="Roll">
        <div class="Spin" :style="`left: -${pxToRem(leftRoll)}`">
          <div class="Box" :class="`rarity-${item.rarity}`" v-for="(item, index) in items" :key="index">
            <img class="Box-img" :src="item.img" alt="item">
            <div class="Box-text">
              {{ item.name }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="Finish" v-if="finish != null"
      :class="`${getFinishObj()?.rarity == 'common' ? 'Finish-back-common' : 'Finish-back-upCommon'}`">
      <TransitionGroup name="list" tag="ul">
        <img class="Finish-img" v-if="awardShow" :src="getFinishObj().img" alt="">
        <div class="Finish-inner" v-if="awardShow">
          <span class="Finish-inner-text">{{ getFinishObj().name }}</span>
          <div class="Finish-inner-btns">
            <div class="Finish-inner-btns-box" @click="takeAward()">Забрать</div>
            <div class="Finish-inner-btns-box" @click="sellAward()">Продать за {{ getFinishObj().sellPrice }}</div>
          </div>
        </div>
      </TransitionGroup>
    </div>
    <div class="items">
      <div class="header">Содержимое кейса</div>
      <div class="list">
        <Caseitem class="item" v-for="(it, index) in this.case?.items" :key="index" :name="it?.name"
          :engType="it?.engType" :rarity="it?.rarity" :img="it?.img" />
      </div>
    </div>
  </div>
</template>

<script>
import Caseitem from "./caseitem/caseitem.vue";
import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default {
  name: 'PanelMenuCaseOpen',
  components: { Caseitem },
  data() {
    return {
      leftRoll: 0,
      items: [],
      isRoll: false,
      finish: null,
      caseId: -1,
      selectedCount: 1,
      awardShow: false,
    };
  },
  mounted() {
    this.generateRandomItems();
  },
  computed: {
    case() {
      return this.getPlayerData.cases.find((el) => el.id == this.$route.params.id);
    },
    getPlayerData() {
      return store.getters.getPlayerData
    },
    rollWidth() {
      return 1496; // ширина Roll в пикселях
    },
    boxWidth() {
      return 435 + 13; // ширина одного элемента Box плюс gap в пикселях
    },
    centerPosition() {
      return this.rollWidth / 2;
    },
  },
  created() {
    if (!window.mp) return
    // Обработчик события для RageMP
    window.mp.events.add('server::playerPanel:shop:case:open', ({ id, type }) => {
      this.openCase(id, type);
    });
  },
  methods: {
    buyCase() {
      RAGE.Server("cef::playerPanel:shop:case:buy", this.$route.params.id);
    },
    takeAward() {
      RAGE.Server("cef::playerPanel:shop:case:takeAward",this.$route.params.id, this.finish);
      this.finish = null;
      this.awardShow = false;
    },
    sellAward() {
      RAGE.Server("cef::playerPanel:shop:case:sellAward",this.$route.params.id, this.finish);
      this.finish = null;
      this.awardShow = false;
    },
    getFinishObj() {
      return this.case.items.find(item => item.id === this.finish)
    },
    pxToRem: function (pxValue, scale = 1) {
      return `${(pxValue / 16) * scale}rem`;
    },
    generateRandomItems: function () {
      const randomItems = Array.from({ length: 100 }, () => {
        const randomIndex = Math.floor(Math.random() * this.case.items.length);
        return { ...this.case.items[randomIndex] };
      });

      this.items = randomItems;
    },
    action: function (type) {
      if (this.case.count == 0) return;
      this.openCase(4, type);
      RAGE.Server("cef::playerPanel:shop:case:open", this.$route.params.id, type);
    },
    openCase: function (targetId, type) {
      if (this.isRoll) return

      if (type == 1) {
        this.finish = targetId;
        this.leftRoll = 0;

        setTimeout(() => {
          this.awardShow = true;
        }, 100);
        return
      }

      this.isRoll = true

      // Устанавливаем определённый объект на индекс 64
      const targetItem = this.case.items.find(item => item.id === targetId);
      if (targetItem) {
        this.items[22] = { ...targetItem }; // Ставим объект на 64 индекс
      }

      setTimeout(() => {
        const interval = setInterval(() => {
          if (this.leftRoll >= 9000) {
            clearInterval(interval)
            setTimeout(() => {
              this.isRoll = false;
              this.finish = targetId;
              this.leftRoll = 0;

              console.log(this.finish);

              setTimeout(() => {
                this.awardShow = true;
              }, 100);
            }, 2000);
            return
          }
          this.leftRoll += 2
        }, 0);
      }, 500);
    },
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>
