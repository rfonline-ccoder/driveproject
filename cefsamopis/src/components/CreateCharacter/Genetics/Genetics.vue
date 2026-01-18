<template>
  <div class="genetics">
    <div class="parents">
      <div class="parent">
        <div class="header">
          <div class="title">Choose genetics</div>
          <div class="type">Father</div>
        </div>
        <div class="list">
          <div class="box" :class="{ 'box-active': internalFather === index + 1 }"
            @click="selectParent(parent, 'Father')" v-for="(parent, index) in 23" :key="index">
            <img class="box-img" :src="require(`./assets/images/father/${index}.png`)" alt="">
          </div>
        </div>
      </div>
      <div class="parent">
        <div class="header">
          <div class="title">Choose genetics</div>
          <div class="type">Mother</div>
        </div>
        <div class="list">
          <div class="box" :class="{ 'box-active': internalMother === index + 1 }"
            @click="selectParent(parent, 'Mother')" v-for="(parent, index) in 21" :key="index">
            <img class="box-img" :src="require(`./assets/images/mother/${parent}.png`)" alt="">
          </div>
        </div>
      </div>
    </div>
    <div class="similarity">
      <div class="similarity-header">
        Similarity with parents
      </div>
      <div class="range">
        <div class="range-header">
          <span class="range-header-text">Father</span>
          <span class="range-header-text">Mother</span>
        </div>
        <input class="range-input" :style="`background-size: ${getPercentRange()}% 100%`" v-model="internalSimilarity"
          step="0.1" min="0" max="1" type="range" @input="handleSimilarity">
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'CCGenetics',
  props: {
    similarity: {
      type: Number,
      default: 0
    },
    father: {
      type: [Number, null],
      default: null,
    },
    mother: {
      type: [Number, null],
      default: null,
    },
  },
  components: {
  },
  data() {
    return {
      parents: [
        {
          type: 'Father',
          list: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
        },
        {
          type: 'Mother',
          list: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
        }
      ],
      internalSimilarity: this.similarity,
      internalFather: this.father,
      internalMother: this.mother,
    }
  },
  computed: {
  },
  watch: {
    name(newValue) {
      this.internalSimilarity = newValue;
    },
    father(newValue) {
      this.internalFather = newValue;
    },
    mother(newValue) {
      this.internalMother = newValue;
    },
  },
  methods: {
    handleSimilarity() {
      this.$emit('update:similarity', Number(this.internalSimilarity));
    },
    getPercentRange() {
      return (this.internalSimilarity - 0) * 100 / (1 - 0);
    },
    selectParent(parent: number, type: string) {
      console.log(parent, type);
      
      this.$emit(`set:parent`, parent, type.toLocaleLowerCase());
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Genetics.module.scss';
</style>