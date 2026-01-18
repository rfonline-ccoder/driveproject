<script>
import { mapState } from "vuex";

import headerData from "./components/header.vue";
import footerData from "./components/footer.vue";

import userPage from "./pages/user.vue";
import skillsPage from "./pages/skills.vue";
import carsPage from "./pages/cars/cars.vue";
import shopPage from "./pages/shop/shop.vue";
import reportPage from "./pages/report.vue";
import forbesPage from "./pages/forbes.vue";
import faqPage from "./pages/faq.vue";
import settingsPage from "./pages/settings.vue";
import RAGE from "@/modules/RAGE/rage";
import { onUnmounted } from "vue";

var panelMenu = {
  data() {
    return {
      page: null,
      pagesData: [
        { Name: "Персонаж", icon: "user", nav: "user" },
        { Name: "Навыки", icon: "skills", nav: "skills" },
        { Name: "Транспорт", icon: "cars", nav: "cars" },
        { Name: "Магазин", icon: "shop", nav: "shop" },
        { Name: "Обращения", icon: "reports", nav: "reports" },
        { Name: "Forbes", icon: "forbes", nav: "forbes" },
        { Name: "Боевой пропуск", icon: "battlePass", nav: "battlepass" },
        { Name: "Помощь", icon: "faq", nav: "faq" },
        { Name: "Настройки", icon: "settings", nav: "settings" },
      ],
    };
  },

  components: {
    headerData,
    footerData,
    userPage,
    skillsPage,
    carsPage,
    reportPage,
    shopPage,
    forbesPage,
    faqPage,
    settingsPage,
  },

  computed: {
    ...mapState({ store: (s) => s.panelMenu }),
  },
  mounted() {
    const currentRoute = this.$route.path;
    document.addEventListener("keyup", this.keyUp);
    const matchedPage = this.pagesData.find((page) =>
      currentRoute.includes("/playerpanel/" + page.nav)
    );
    if (matchedPage) {
      this.page = matchedPage;
    } else {
      if (currentRoute.includes("/playerpanel/caseopen")) {
        this.page = null;
        return;
      }
      // Если текущий маршрут не соответствует ни одному из маршрутов, устанавливаем первый из списка
      this.page = this.pagesData[0];
      this.$router.push(`/playerpanel/${this.page.nav}`);
    }
  },
  onUnmounted() {
    document.removeEventListener("keyup", this.keyUp);
  },
  methods: {
    setPage(page) {
      this.page = page;

      //   console.log(this.page);

      this.$router.push("/playerpanel/" + this.page.nav);
    },

    keyUp(event) {
      const path = window.router.currentRoute._rawValue.fullPath;
      let splitData = path.split('/');

      if (splitData[1] !== 'playerpanel') return;

      switch(event.keyCode) {
        case 27:
          this.onClose();
          return;
      }
    },

    onClose() {
      RAGE.Client("client.gameMenu.close");
    },
  },
};

export default panelMenu;
</script>

<template>
  <transition name="fade">
    <div class="panelMenu_wallpapper">
      <div class="panelMenu_conteiner">
        <headerData
          :playerData="store.playerData"
          :pagesData="pagesData"
          :page="page"
          @set:page="setPage"
        />
        <div class="panelMenu_conteiner_content">
          <router-view v-slot="{ Component }" class="expanded">
            <transition name="fade">
              <component :is="Component" :playerData="store?.playerData" />
            </transition>
          </router-view>
        </div>

        <div class="panelMenu_conteiner_footer">
          <footerData
            :keyData="'ESCAPE'"
            :description="'ВЫЙТИ'"
            @close:action="onClose()"
          />
        </div>
      </div>
    </div>
  </transition>
</template>

<style src="./style.scss" lang="scss"></style>
