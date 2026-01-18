<template>
  <div class="listPlayer">
    <div class="inner">
      <Header @selectSort="selectSort" :selected="selectedSort" @updateFind="updateFind" />
      <List :list="getFilterSortListPlayer" />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Header from '@/components/listPlayer/header/Header.vue';
import List from '@/components/listPlayer/list/List.vue';
import store from '@/store';
import { Player_Type } from './store';
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'VListPlayer',
  components: {
    Header,
    List
  },
  data() {
    return {
      search: '',
      find: '',
      selectedSort: -1,
    }
  },
  computed: {
    getListPlayer(): Player_Type[] {
      return store.getters.getListPlayer
    },
    getFilterSortListPlayer(): Player_Type[] {
      let array = this.getListPlayer;

      array = array.filter((item) => {
        return item?.Name?.toLowerCase().includes(this.find.toLowerCase()) || String(item?.StaticId)?.toLowerCase().includes(this.find.toLowerCase())
      });

      if (this.getListPlayer && Array.isArray(this.getListPlayer)) {
        if (this.selectedSort == 0) {
          array = array.sort((a, b) => b.Lvl - a.Lvl);
        }

        if (this.selectedSort == 1) {
          array = array.sort((a, b) => a.StaticId - b.StaticId);
        }

        if (this.selectedSort == 2) {
          array = array.sort((a, b) => a.Fraction.localeCompare(b.Fraction));
        }

        if (this.selectedSort == 3) {
          array = array.sort((a, b) => a.Name.localeCompare(b.Name));
        }

        if (this.selectedSort == 4) {
          array = array.sort((a, b) => b.Name.localeCompare(a.Name));
        }

        if (this.selectedSort == 5) {
          array = array.sort((a, b) => a.Id - b.Id);
        }

        if (this.selectedSort == 6) {
          array = array.sort((a, b) => b.Session.localeCompare(a.Session));
        }
      }

      return array
    }
  },

  mounted() {
    document.addEventListener("keyup", this.keyUp);
  },

  onUnmounted() {
    document.removeEventListener("keyup", this.keyUp);
  },

  methods: {
    selectSort(index: number) {
      if (index != this.selectedSort) {
        this.selectedSort = index;
      } else {
        this.selectedSort = -1;
      }
    },

    keyUp(event) {
      if (window.router.currentRoute._rawValue.fullPath !== '/listPlayer') return;

      switch(event.keyCode) {
        case 27:
          this.onClose();
          return;
      }
    },

    updateFind(value: string) {
      this.find = value;
    },

    onClose() {      
      RAGE.Client("client.playerList.close");
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/ListPlayer.module.scss';
</style>
