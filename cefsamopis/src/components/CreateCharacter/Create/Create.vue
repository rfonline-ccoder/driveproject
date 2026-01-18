<template>
  <div class="create">
    <div class="inner">
      <div class="genders">
        <div @click="setGender(false)" class="gender gFemale" :class="{ 'gFemale-active': internalGender == false }">
          <Icon :name="'female'" />
        </div>
        <div @click="setGender(true)" class="gender gMale" :class="{ 'gMale-active': internalGender == true }">
          <Icon :name="'male'" />
        </div>
        <div class="genders-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
      </div>
      <div class="field">
        <input class="field-input" type="text" placeholder="Ваше имя" v-model="internalName" @input="handleNameChange">
      </div>
      <div class="field">
        <input class="field-input" type="text" placeholder="Ваше фамилия" v-model="internalFamily"
          @input="handleFamilyChange">
      </div>
      <div class="languages">
        <div class="language" :class="{ 'language-selected': item.id == language }" @click="setLanguage(item.id)"
          v-for="(item, index) in languages" :key="index">
          <div class="language-header">
            <Icon :name="item.flag" />
            <span>Russia</span>
          </div>
          <div class="language-descsription" v-if="item.id == language">
            {{ item.description }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Icon from './assets/images/icon/Icon.vue';

export default defineComponent({
  name: 'CCCreate',
  props: {
    gender: Boolean,
    name: String,
    family: String,
    language: {
      type: [Number, null],
      default: null,
    },
  },
  components: {
    Icon
  },
  data() {
    return {
      internalGender: this.gender,
      internalName: this.name, // инициализируем внутреннее состояние значением пропса
      internalFamily: this.family, // то же самое для family
      languages: [
        {
          id: 0,
          flag: 'ru',
          text: 'Russia',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        {
          id: 1,
          flag: 'ru',
          text: 'Russia',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
        {
          id: 2,
          flag: 'ru',
          text: 'Russia',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        },
      ],
    }
  },
  computed: {
  },
  watch: {
    name(newValue) {
      this.internalName = newValue;
    },
    family(newValue) {
      this.internalFamily = newValue;
    },
    gender(newValue) {
      this.internalGender = newValue;
    },
  },
  methods: {
    setGender(gender: boolean) {
      this.$emit('set:gender', gender);
    },
    setLanguage(lang: number) {
      this.$emit('set:language', lang);
    },
    handleNameChange() {
      this.$emit('update:name', this.internalName); // применяем $emit для обновления родительского состояния
    },
    handleFamilyChange() {
      this.$emit('update:family', this.internalFamily); // аналогично для family
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Create.module.scss';
</style>