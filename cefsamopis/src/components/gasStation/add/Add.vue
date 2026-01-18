<template>
  <div class="add">
    <div class="header">
      <span class="header-title">Наша продукция</span>
      <div class="header-description">Не забывайте покупать нашу продукцию которая поможет вам</div>
    </div>
    <div class="inner">
      <div class="box" :class="{ 'box-selected': item.counter }" v-for="(item, index) in adds" :key="index">
        <div class="box-visual">
          <div class="box-visual-image">
            <img :class="`box-visual-image-${item.img}`" :src="require(`./assets/images/${item.img}.png`)" alt="">
          </div>
          <div class="box-visual-info">
            <span class="box-visual-info-title">{{ item.title }}</span>
            <span class="box-visual-info-description">{{ item.description }}</span>
            <div class="box-visual-info-price">
              <span class="box-visual-info-price-number">${{ item.perPiece.toLocaleString() }}</span>
              <span class="box-visual-info-price-text"> / За штуку</span>
            </div>
          </div>
        </div>
        <div class="box-controller">
          <div class="button" @click="addTool(item.id)" v-if="!item.counter">Добавить в корзину</div>
          <div class="controller" v-else>
            <div class="action" @click="changeCount(item.id, false)">-</div>
            <div class="count">{{ item.counter }} шт</div>
            <div class="action" @click="changeCount(item.id, true)">+</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'GasStation-Add',
  props: {
  },
  components: {
  },
  data() {
    return {
      adds: [
        {
          id: 0,
          title: 'Канистра',
          img: 'canister',
          description: 'Для заправки авто',
          perPiece: 2000,

          counter: 0,
        },
        {
          id: 1,
          title: 'Набор инструментов',
          img: 'repairKit',
          description: 'Для починки авто',
          perPiece: 2500,

          counter: 0,
        },
        {
          id: 2,
          title: 'Аккамулятор',
          img: 'battery',
          description: 'Для ремонта авто',
          perPiece: 3000,

          counter: 0,
        },
      ],
    }
  },
  computed: {
  },
  methods: {
    addTool(id: number) {
      const tool = this.adds.find((item) => item.id == id);

      if (!tool) return

      tool.counter = 1;
    },
    changeCount(id: number, state: boolean) {
      const tool = this.adds.find((item) => item.id == id);

      if (!tool) return

      if (state) {
        tool.counter++
      } else {
        if (tool.counter - 1 >= 0) {
          tool.counter--
        } else {
          tool.counter = 0;
        }
      }
    }
  },
  watch: {
    adds: {
      handler(value) {
        const totalValue = value.reduce((acc, item) => {
          const itemTotal = item.counter * item.perPiece;

          // Добавляем к общей сумме
          acc.result += itemTotal;

          // Добавляем количество для каждого товара по title
          acc[item.img] = item.counter; // Используем 'img' как ключ

          return acc;
        }, { result: 0 });
        this.$emit('updateAdd', totalValue);
      },
      deep: true
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Add.module.scss';
</style>
