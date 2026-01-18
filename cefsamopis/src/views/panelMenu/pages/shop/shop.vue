<template>
  <div class="panelMenu_conteiner_content-shop">
    <div class="panelMenu_conteiner_content-shop_header">
      <div class="panelMenu_conteiner_content-shop_header-pages">
        <div class="panelMenu_conteiner_content-shop_header-pages__item" :class="{ active: this.currentPage === item }"
          v-for="(item, index) in pagesList" @click="this.selectPage(item)" :key="index">
          {{ item.name }}
        </div>
        <div class="panelMenu_conteiner_content-shop_header-pages__add">
          <div class="panelMenu_conteiner_content-shop_header-pages__add-item"
            :class="{ 'add-item-active': this.currentPage?.route == 'details' }"
            @click="selectPage({ route: 'details', name: 'Транспорт' })">
            <Icon :name="'details'" />
            Детализация
          </div>
          <div class="panelMenu_conteiner_content-shop_header-pages__add-item"
            :class="{ 'add-item-active': this.currentPage?.route == 'items' }"
            @click="selectPage({ route: 'items', name: 'Транспорт' })">
            <Icon :name="'items'" />
            Предметы
          </div>
        </div>
      </div>
    </div>
    <div class="panelMenu_conteiner_content-shop_content">
      <!-- <component :is="this.currentPage?.page" /> -->
      <router-view v-slot="{ Component }" class="expanded">
        <component :is="Component" @action="action" />
      </router-view>
    </div>
    <ModalBuy v-if="modalBuy" :id="modalBuy?.id" :itemType="modalBuy?.itemType" :discount="modalBuy?.discount" :text="modalBuy?.text"
      :price="modalBuy?.price" :add="modalBuy?.add" :rarity="modalBuy?.rarity" :image="modalBuy?.image"
      @close="closeModalBuy()" />
    <ModalNick v-if="IsModalNick" @close="closeModalNick()" />
  </div>
</template>

<script>
import Icon from "../../assets/shop/icon/Icon.vue";
import cases from "./subpages/cases/cases.vue";
import ModalBuy from "./subpages/modalBuy/modalBuy.vue";
import ModalNick from "./subpages/modalNick/modalNick.vue";

export default {
  name: 'PanelMenuShop',
  components: { cases, Icon, ModalBuy, ModalNick },
  data() {
    return {
      IsModalNick: false,
      modalBuy: null,
      currentPage: null,
      pagesList: [
        {
          route: "cases",
          name: "Кейсы",
          page: cases,
        },
        {
          route: "clothes",
          name: "Одежда",
        },
        {
          route: "currency",
          name: "Валюта",
        },
        {
          route: "vehicles",
          name: "Транспорт",
        },
        {
          route: "personages",
          name: "Персонаж",
        },
        {
          route: "animations",
          name: "Анимации",
        },
        {
          route: "premium",
          name: "Премиум",
        },
        {
          route: "startPack",
          name: "Стартовые наборы",
        },
      ],
    };
  },

  props: {},
  mounted() {
    if (this.currentPage == null) {
      this.currentPage = this.pagesList[0];
      this.$router.push("/playerpanel/shop/" + this.currentPage.route);
    }
  },
  methods: {
    selectPage(page) {
      this.currentPage = page;
      this.$router.push("/playerpanel/shop/" + this.currentPage.route);
    },
    closeModalBuy() {
      this.modalBuy = null;
    },
    closeModalNick() {
      this.IsModalNick = false;
    },
    action(data) {
      this.modalBuy = {
        itemType: data.itemType,
        id: data.id,
        discount: data.discount,
        image: data.image,
        text: data.name,
        price: data.price,
        add: data.add,
        rarity: data.rarity,
      }
    }
  },
};
</script>
