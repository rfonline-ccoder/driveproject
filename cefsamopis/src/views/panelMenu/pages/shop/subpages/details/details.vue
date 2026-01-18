<template>
  <div class="details">
    <div class="list">
      <div class="item" v-for="(detail, index) in this.getPlayerData.details" :key="index">
        <div class="item-title">{{ detail.title }}</div>
        <div class="item-table">
          <div class="item-table-header">
            <div class="item-table-box-block" :class="`item-table-box-${header.type}`" v-for="(header, index) in header"
              :key="index">{{ header.text }}</div>
          </div>
          <div class="item-table-box" v-for="(item, index) in detail.list" :key="index">
            <div class="item-table-box-block"
              :class="`item-table-box-${header.type} ${header.type == 'state' ? item[header.type] ? 'green' : 'red' : ''}`"
              v-for="(header, index) in header" :key="index">{{ header.type == 'state' ? item[header.type] ? 'Успешно' :
                'Ошибка' : item[header.type] }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import store from "@/store/index"

export default {
  name: 'PanelMenuItems',
  components: {
  },
  data() {
    return {
      header: [
        {
          type: 'date',
          text: 'Дата и время',
        },
        {
          type: 'text',
          text: 'Операция',
        },
        {
          type: 'state',
          text: 'Статус',
        }
      ]
    };
  },
  computed: {
    getPlayerData() {
      return store.getters.getPlayerData
    },
  },
  methods: {
    selectCase(val) {
      console.log(val);
    }
  },
};
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>