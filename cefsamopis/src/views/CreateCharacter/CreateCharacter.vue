<template>
  <div class="create-character">
    <img class="logo" src="./assets/images/svg/logo.svg" alt="">
    <div class="controllers">
      <div class="controller controller-back" @click="back()">
        Back
      </div>
      <div class="controller controller-continue" @click="cont()">
        Continue
      </div>
    </div>
    <div class="header">
      <div class="header-title">Character {{ headerText[page] }}</div>
      <div class="header-description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin feugiat rhoncus
        dui, vel molestie sapien consequat posuere.</div>
    </div>
    <Menu :page="page" @set-page="setPage" />
    <Create v-if="page == 0" :gender="gender" :name="name" :family="family" :language="language"
      @update:name="name = $event" @update:family="family = $event" @set:language="setLanguage"
      @set:gender="setGender" />
    <Genetics v-if="page == 1" :similarity="similarity" @update:similarity="setSimilarity" @set:parent="setParent"
      :father="father" :mother="mother" />
    <Appearance v-if="page == 2" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Menu from '@/components/CreateCharacter/Menu/Menu.vue';
import Create from '@/components/CreateCharacter/Create/Create.vue';
import Genetics from '@/components/CreateCharacter/Genetics/Genetics.vue';
import Appearance from '@/components/CreateCharacter/Appearance/Appearance.vue';
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'VCreateCharacter',
  components: {
    Menu,
    Create,
    Genetics,
    Appearance
  },
  data() {
    return {
      gender: true,
      page: 0 as number,
      name: '',
      family: '',
      language: null as number | null,
      similarity: 0.5,
      father: 1 as number,
      mother: 1 as number,
      headerText: {
        0: 'creature',
        1: 'genetics',
        2: 'genetics',
      }
    }
  },
  computed: {
  },
  methods: {
    back() {
      if (this.page <= 0) {
        console.log('max');
      } else {
        this.page--;
      }
    },
    cont() {
      if (this.page === 2) {
        if (this.name.length < 3 || this.family.length < 3) {
          //TODO: нотифи 
        } else {
          RAGE.Client("client.creator.save", this.name, this.family);
        }
      } else if (this.page < 2) {
        this.page++;
      }
    },
    setGender(gender: boolean) {
      this.gender = gender;

      RAGE.Client("client.creator.edit", "gender", this.gender);
    },
    setPage(page: 0 | 1 | 2) {
      this.page = page;
    },
    setLanguage(lang: number) {
      this.language = lang;
    },
    setSimilarity(similarity: number) {
      this.similarity = similarity;

      RAGE.Client("client.creator.edit", "skinDifference", Number(this.similarity));
    },
    setParent(parent: number, type: 'father' | 'mother') {
      this[type] = parent;

      RAGE.Client("client.creator.edit", type, parent);
    }
  },
});
</script>

<style lang="scss" scoped>
@import './assets/style/CreateCharacter.module.scss';
</style>
