<template>
  <div class="main">
    <Header />
    <div class="inner">
      <div class="categories">
        <div class="category">
          <div class="category-inner">
            Бесплатно
            <img class="category-icon" src="./assets/images/svg/mark.svg" alt="">
          </div>
        </div>
        <div class="category yellow">
          <div class="category-inner">
            Премиум
            <img class="category-icon" src="./assets/images/svg/premium.svg" alt="">
          </div>
        </div>
      </div>
      <div class="list" :ref="`scrollContainer`">
        <div class="box" v-for="(item, index) in levelsWithProgress" :key="index">
          <Box :item="item" :type="'free'" />
          <div class="exp">
            <div class="line">
              <div class="line-progress" :style="`width: ${item.percentage}%;`"></div>
            </div>
            <div class="circle" :class="{ 'circle-active': item.percentage == 100 }">{{ item.lvl }}</div>
          </div>
          <Box :item="item" :type="'premium'" />
        </div>
      </div>
    </div>
    <div class="controller">
      <div class="controller-box">
        <div class="controller-key">←</div>
        <div class="controller-key">→</div>
        <span>НАВИГАЦИЯ</span>
      </div>
      <div class="controller-box">
        <div class="controller-key">B</div>
        <span>МОЙ УРОВЕНЬ</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">

import { defineComponent } from 'vue';
import Header from '../global/header/Header.vue';
import Box from './components/Box/Box.vue';
import store from "@/store/index"

export default defineComponent({
  name: 'BPMain',
  props: {
  },
  components: {
    Header,
    Box
  },
  data() {
    return {
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
      blinkInterval: -1,
    }
  },
  computed: {
    levelsWithProgress(): any {
      let cumulativeExp = 0; // накопленный опыт для уровней
      return this.List.map((item, index) => {
        cumulativeExp += item.exp; // общий опыт на уровне
        let percentage = 0;
        if (this.CurrentExp >= cumulativeExp) {
          percentage = 100; // уровень полностью заполнен
        } else if (index === 0) { // для первого уровня
          percentage = Math.round((this.CurrentExp / item.exp) * 100);
        } else { // для других уровней
          const previousCumulativeExp = cumulativeExp - item.exp; // опыт до текущего уровня
          const expAvailableForCurrentLevel = this.CurrentExp - previousCumulativeExp; // доступный опыт для текущего уровня
          const expForCurrentLevel = item.exp; // опыт для этого уровня

          percentage = Math.round((expAvailableForCurrentLevel / expForCurrentLevel) * 100);
        }

        if (percentage < 0) {
          percentage = 0; // меньше 0%
        }
        return {
          ...item,
          percentage
        };
      });
    },
    GetCurrentLvl() {
      let number = 1;

      number = this.levelsWithProgress.filter((item) => item.percentage == 100).length;

      if (number == 0) {
        number = 1;
      }

      return number
    },
    List() {
      return store.getters.getBattlePassData.list
    },
    CurrentExp() {
      return store.getters.getBattlePassData.currentExp
    },
  },
  mounted() {
    window.addEventListener("keydown", this.keyDown);
    this.$nextTick(() => {
      const scrollContainer = this.$refs['scrollContainer'] as any;

      if (!scrollContainer) return

      // Проверка на наличие элемента
      if (scrollContainer) {
        scrollContainer.addEventListener('mousedown', (e) => this.onMouseDown(e));
        scrollContainer.addEventListener('mouseleave', () => this.onMouseLeave());
        scrollContainer.addEventListener('mouseup', () => this.onMouseUp());
        scrollContainer.addEventListener('mousemove', (e) => this.onMouseMove(e));
      }
    });
  },
  unmounted() {
    window.removeEventListener('keydown', this.keyDown);
  },
  methods: {
    async keyDown(e) {
      // e.preventDefault();
      const scrollContainer = this.$refs['scrollContainer'] as any; // Берем первый элемент
      if (e.keyCode == 37) {
        if (!scrollContainer) return
        scrollContainer.scrollLeft -= 10;
      } else if (e.keyCode == 39) {
        if (!scrollContainer) return
        scrollContainer.scrollLeft += 10;
      } else if (e.keyCode == 66) {
        this.scrollToItem(this.GetCurrentLvl - 1);
      }
    },
    scrollToItem(index: number) {
      const container = this.$refs.scrollContainer as HTMLDivElement;
      const item = container.children[index] as HTMLElement;

      if (item) {
        const itemPosition = item.offsetLeft;
        const scrollContainerWidth = container.clientWidth;

        // Прокрутка к элементу
        container.scrollTo({
          left: itemPosition - (scrollContainerWidth / 2) + (item.clientWidth / 2),
          behavior: 'smooth'
        });

        // Анимация мигания блока
        let blinkCount = 0;
        if (this.blinkInterval) {
          clearInterval(this.blinkInterval);
        }
        this.blinkInterval = setInterval(() => {
          item.style.opacity = item.style.opacity === '0' ? '1' : '0'; // Переключаем непрозрачность
          blinkCount++;

          // Останавливаем мигание после 6 раз (3 мигания)
          if (blinkCount >= 6) {
            clearInterval(this.blinkInterval);
            item.style.opacity = '1'; // Убедимся, что элемент возвращается к полной непрозрачности
          }
        }, 250); // Мигание каждые 250 миллисекунд (можно изменить на свое усмотрение)
      }
    },
    onMouseDown(e) {
      this.isDragging = true;
      const scrollContainer = this.$refs['scrollContainer'] as any; // Берем первый элемент
      if (!scrollContainer) return
      this.startX = e.pageX - scrollContainer.getBoundingClientRect().left;
      this.scrollLeft = scrollContainer.scrollLeft;
      scrollContainer.style.cursor = 'grabbing'; // Изменяем курсор
    },
    onMouseLeave() {
      this.isDragging = false;
      const scrollContainer = this.$refs['scrollContainer'] as any; // Берем первый элемент
      if (!scrollContainer) return
      scrollContainer.style.cursor = 'grab'; // Возвращаем курсор
    },
    onMouseUp() {
      this.isDragging = false;
      const scrollContainer = this.$refs['scrollContainer'] as any; // Берем первый элемент
      if (!scrollContainer) return
      scrollContainer.style.cursor = 'grab'; // Возвращаем курсор
    },
    onMouseMove(e) {
      if (!this.isDragging) return;
      e.preventDefault();
      const scrollContainer = this.$refs['scrollContainer'] as any; // Берем первый элемент
      if (!scrollContainer) return
      const x = e.pageX - scrollContainer.getBoundingClientRect().left;
      const walk = (x - this.startX) * 2; // Коэффициент скорости
      scrollContainer.scrollLeft = this.scrollLeft - walk;
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Main.module.scss';
</style>
