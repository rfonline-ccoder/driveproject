<script>
import RAGE from "@/modules/RAGE/rage";
import store from "@/store/index"
import { nextTick } from "vue";

export default {
  name: 'PanelMenuReport',
  data() {
    return {
      currentPage: "report",
      pagelList: [
        {
          route: "report",
          name: "Обращения",
        },
        {
          route: "moderation",
          name: "Модерация",
        },
        {
          route: "statistic",
          name: "Статистика",
        },
      ],
      adminActions: [
        {
          id: 0,
          text: 'Телепортироваться',
        },
        {
          id: 1,
          text: 'Следить',
        },
        {
          id: 2,
          text: 'Телепортировать к себе',
        },
        {
          id: 3,
          text: 'Закрыть обращение',
        },
        {
          id: 4,
          text: 'Помощь другого администратора',
        },
      ],
      currentReport: null,
      margin: {
        left: 0,
        top: 20,
        right: 0,
        bottom: 20
      },
    };
  },
  created() {
    if (!window.mp) return
    // Обработчик события для RageMP
    window.mp.events.add('server::playerPanel:reports:currentReport', ({ id }) => {
      this.currentReport = id;
    });
  },
  computed: {
    getReportData() {
      return store.getters.getReportData
    },
    charts() {
      return store.getters.getReportData.stats.charts
    },
    stats() {
      return store.getters.getReportData.stats.list
    },
    getPlayerData() {
      return store.getters.getPlayerData
    },
    getActionButtons() {
      return this.getReportData.isAdmin
        ? [
          { Name: "Телепорт", Callback: "teleport" },
          {
            Name: "Закрыть обращение",
            Callback: "close",
            Predicate: (item) => {
              return !item.IsClosed;
            },
          },
        ]
        : [{ Name: "Закрыть обращение", Callback: "close" }];
    },
    FilterReports() {
      let array = [];

      array = this.getReportData.reports.filter((item) => item.type == this.currentPage);

      return array
    },
    getCurrentReport() {
      return this.currentReport ? this.getReportData.reports.find((item) => item.uuid == this.currentReport) : null;
    },
    getCountTypeReports() {
      const counts = {
        moderation: 0,
        report: 0
      };

      this.getReportData.reports.forEach(item => {
        if (item.type === 'moderation') {
          counts.moderation++;
        } else if (item.type === 'report') {
          counts.report++;
        }
      });

      return counts;
    }
  },
  mounted() {
    window.addEventListener("keydown", this.keyDown);
    setInterval(() => {
      if (this.currentPage != 'statistic') return;
      this.charts.forEach((chartData, index) => {
        // console.log('Attempting to draw chart for index:', index);
        this.drawChart(chartData.week, index);
      });
    }, 100);
  },
  unmounted() {
    window.removeEventListener('keydown', this.keyDown);
  },
  methods: {
    getReport(id) {
      return this.getReportData.reports.find((item) => item.uuid == id);
    },
    drawChart(dataPoints, index) {
      const canvasRef = this.$refs[`canvas${index}`][0];

      // Проверка, что canvasRef действительно является canvas элементом
      if (!(canvasRef instanceof HTMLCanvasElement)) {
        // console.error('Reference to canvas is not a valid HTMLCanvasElement', canvasRef);
        return;
      }

      // Обновление размеров canvas
      const width = canvasRef.clientWidth; // Получаем ширину из стилей
      const height = canvasRef.clientHeight; // Получаем высоту из стилей

      // Увеличиваем размеры канваса для ретинизации
      const scaleFactor = window.devicePixelRatio || 1; // Получаем коэффициент масштабирования
      canvasRef.width = width * scaleFactor;  // Установка ширины в атрибут
      canvasRef.height = height * scaleFactor; // Установка высоты в атрибут

      const ctx = canvasRef.getContext('2d');
      if (!ctx) {
        console.error('Failed to get canvas context');
        return;
      }

      // Масштабируем контекст
      ctx.scale(scaleFactor, scaleFactor);

      const padding = 40;
      const chartWidth = width - padding * 2;
      const chartHeight = height - padding * 2;
      const maxValue = Math.max(...dataPoints.map(point => point.value));

      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      ctx.moveTo(padding, height - padding - (dataPoints[0].value / maxValue) * chartHeight);

      dataPoints.forEach((point, index) => {
        const x = padding + (index * chartWidth) / (dataPoints.length - 1);
        const y = height - padding - (point.value / maxValue) * chartHeight;
        ctx.lineTo(x, y);
      });

      ctx.strokeStyle = '#45B2EF'; // Цвет линии
      ctx.lineWidth = 2;
      ctx.stroke();

      // Рисуем точки на графике
      dataPoints.forEach((point, index) => {
        const x = padding + (index * chartWidth) / (dataPoints.length - 1);
        const y = height - padding - (point.value / maxValue) * chartHeight;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2); // Рисуем круги радиусом 5
        ctx.fillStyle = '#45B2EF'; // Цвет точек
        ctx.fill();
      });

      // Рисуем метки под графиком
      ctx.fillStyle = 'rgba(255, 255, 255, 0.50)'; // Цвет текста
      ctx.font = '500 16px "DIN Pro"'; // Задаем стиль текста

      dataPoints.forEach((point, index) => {
        const x = padding + (index * chartWidth) / (dataPoints.length - 1);
        ctx.fillText(point.text, x - ctx.measureText(point.text).width / 2, height - padding + 20);
      });
    },
    sortReports(a, b) {
      if (a.Admin != -1 && b.Admin != -1) {
        return 0;
      } else if (a.Admin != -1) {
        return -1;
      } else {
        return 1;
      }
    },
    getLastMessage(item) {
      var messages = item.filter((x) => x.Author != -1);
      return messages[messages.length - 1];
    },
    async selectReport(id) {
      // console.log('selectReport', id, this.currentReport);
      if (this.currentReport == id) return;

      console.log(this.getReport(id), id, this.getReportData.reports);

      // if (this.getReportData.isAdmin && this.getReport(id).Admin != -1) {
      //   console.log(this.getReportData.isAdmin, this.getReport(id).Admin, 'Репорт уже занят');
      //   if (window) {
      //     window.__dispatch__("notifications/push", [
      //       "error",
      //       "Репорт уже занят",
      //       3000,
      //     ]);
      //   }
      //   return;
      // }

      // if (this.getReportData.isAdmin) {
      //   RAGE.Server("server.reports.select", id);
      //   return;
      // }

      this.currentReport = id;

      if (this.getCurrentReport.type == 'report') {
        await nextTick();
        this.chatScroll();
      }
    },
    chatScroll() {
      this.$refs.chat.scrollTo({
        top: this.$refs.chat.scrollHeight,
        behavior: "smooth",
      });
    },
    onClick_actionButton(item) {
      RAGE.Server(
        "server.reports.actionButton",
        this.currentReport,
        item.Callback
      );
    },
    isAuthor(reportAuthor, item) {
      return this.getReportData.isAdmin
        ? item.Author != reportAuthor
        : item.Author == reportAuthor;
    },
    sendMessage() {
      if (this.getReportData.input.replace(" ", "").length == 0) return;
      RAGE.Server(
        "server.reports.send",
        this.currentReport,
        this.getReportData.input
      );
      this.getReportData.input = "";
    },
    checkBothAuthor(index, message) {
      return index > 0 ? this.getCurrentReport.ChatMessages[index - 1].AuthorUuid != message : true
    },
    selectPage(router) {
      this.currentPage = router;
      this.currentReport = null;
    },
    changeChartData(index, type) {
      this.charts[index].current = type
    },
    adaptiveChartHeight(px) {
      const rem = this.pxToRem(px);
      return this.remToPx(rem)
    },
    pxToRem: function (pxValue, scale = 1) {
      return (pxValue / 16) * scale;
    },
    remToPx(rem) {
      const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      return rem * rootFontSize;
    },

    adminAction(id) {
      RAGE.Server("cef::playerPanel:report:admin:action", id, this.currentReport);
    },

    async keyDown(e) {
      if (this.currentReport != null)
        switch (e.keyCode) {
          case 13: // Enter
            this.sendMessage();
            break;
        }
    },

    actionAdvertisement(state) {
      RAGE.Server("cef::playerPanel:report:advertisement:action", this.currentReport, state);
    },
    actionChangeLogo(state) {
      RAGE.Server("cef::playerPanel:report:changeLogo:action", this.currentReport, state);
    },

    createReport() {
      RAGE.Server("cef::playerPanel:report:create", this.getPlayerData.uuid);
    }
  },
};
</script>

<template>
  <div class="panelMenu_conteiner_content-report">
    <div class="panelMenu_conteiner_content-report__conteiner leftBlock"
      :class="{ 'leftBlock-statistic': currentPage == 'statistic' }">
      <div class="panelMenu_conteiner_content-report__conteiner-pages"
        :class="{ 'container-pages-small': currentPage == 'statistic' }" v-if="getReportData.isAdmin">
        <div class="panelMenu_conteiner_content-report__conteiner-pages__item"
          :class="{ active: currentPage == item.route }" v-for="(item, index) in pagelList"
          @click="selectPage(item.route)" :key="index">
          <span v-html="$svg('panelMenu_reportPage_' + item.route)"></span>
          <p>{{ item.name }}</p>
          <a class="panelMenu_conteiner_content-report__conteiner-pages__item-total" v-if="item.route != 'statistic'">
            {{ getCountTypeReports[item.route] }}
          </a>
        </div>
      </div>
      <div class="panelMenu_conteiner_content-report__conteiner-add" v-if="!getReportData.isAdmin">
        <span class="panelMenu_conteiner_content-report__conteiner-add-title">Список обращений</span>
        <div class="panelMenu_conteiner_content-report__conteiner-add-box" @click="createReport()">
          <img class="panelMenu_conteiner_content-report__conteiner-add-box-img" src="../assets/report/add.svg" alt="">
        </div>
      </div>
      <div class="panelMenu_conteiner_content-report__conteiner-reportList" v-if="currentPage != 'statistic'">
        <div class="panelMenu_conteiner_content-report__conteiner-reportList__item"
          :class="{ 'panelMenu_conteiner_content-report__conteiner-reportList__item-active': item.uuid == this.currentReport }"
          :key="index" @click="selectReport(item.uuid)" v-for="(item, index) in FilterReports">
          <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-header">
            <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-header__data">
              <span><b>№</b> {{ item.uuid }}</span>
              <span><b>Игрок</b> {{ item.Author.name }} #{{ item.Author.uuid }} <a></a></span>
            </div>
            <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-header__time">
              {{ item.date }} {{ item.time }}
            </div>
          </div>
          <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-text">
            <span v-if="item.type == 'report'">
              {{
                getLastMessage(item.ChatMessages) != null
                  ? getLastMessage(item.ChatMessages).Text
                  : ""
              }}
            </span>
            <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-advertisement"
              v-if="item.type == 'moderation' && item.subType == 'advertisement'">
              <span
                class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-advertisement-title">Объявление</span>
              {{ item.text }}
            </div>
            <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo"
              v-if="item.type == 'moderation' && item.subType == 'changeLogo'">
              <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos">
                <img
                  class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-logo panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-old"
                  :src="item.oldLogo" alt="">
                <img
                  class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-logo panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-logos-new"
                  :src="item.newLogo" alt="">
              </div>
              <div class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text">
                <span
                  class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text-title">Заявка
                  на смену логотипа</span>
                <span
                  class="panelMenu_conteiner_content-report__conteiner-reportList__item-text-changeLogo-text-description">{{
                    item.text }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="panelMenu_conteiner_content-report__conteiner-statistic" v-show="currentPage == 'statistic'">
        <div class="panelMenu_conteiner_content-report__conteiner-statistic-list">
          <div class="panelMenu_conteiner_content-report__conteiner-statistic-list-box" v-for="(item, index) in stats"
            :key="index">
            <span class="panelMenu_conteiner_content-report__conteiner-statistic-list-box-title">{{ item.title }}</span>
            <span class="panelMenu_conteiner_content-report__conteiner-statistic-list-box-description">{{
              item.description }}</span>
          </div>
        </div>
        <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts">
          <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box"
            v-for="(item, index) in charts" :key="index">
            <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box-header">
              <span class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box-header-title">График
                репортов</span>
              <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box-header-btns">
                <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box-header-btns-box">Неделя
                </div>
              </div>
            </div>
            <div class="panelMenu_conteiner_content-report__conteiner-statistic-charts-box-chart">
              <canvas :ref="'canvas' + index"></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="panelMenu_conteiner_content-report__conteiner rightBlock" v-if="currentPage != 'statistic'">
      <div class="panelMenu_conteiner_content-report__conteiner-current" v-if="getCurrentReport">
        <div class="header">
          <img class="header-avatar" :src="`${getCurrentReport.Author.avatar}`" alt="" />
          <div class="header-text">
            <div class="header-text-title">
              {{ getCurrentReport.Author.name }} #{{ getCurrentReport.Author.uuid }}
            </div>
            <div class="header-text-description">
              <div class="header-text-description-box"><span>Номер</span> {{ getCurrentReport.uuid }}</div>
              <div class="header-text-description-box"><span>Статус</span> {{ getCurrentReport.IsClosed ? 'Закрыто' :
                'Открыто' }}</div>
            </div>
          </div>
        </div>
        <div v-if="getCurrentReport.type == 'report'" class="chat" ref="chat">
          <div class="chat-box"
            :class="{ 'chat-box-default': message.AuthorUuid != -1, 'chat-box-both': !checkBothAuthor(index, message.AuthorUuid), 'chat-box-admin': message.IsAdmin, 'chat-box-your': message.AuthorUuid == getPlayerData.uuid }"
            v-for="(message, index) in getCurrentReport.ChatMessages" :key="index">
            <div class="chat-box-avatar" v-if="message.AuthorUuid != -1">
              <img v-if="checkBothAuthor(index, message.AuthorUuid)" class="chat-box-avatar-img"
                :src="`${message.Avatar}`" alt="" />
            </div>
            <div class="chat-box-text" v-if="message.AuthorUuid != -1">
              <div class="chat-box-text-message">
                {{ message.Text }}
              </div>
              <div class="chat-box-text-date">
                {{ message.Date }}
              </div>
            </div>
            <div class="chat-box-system" v-if="message.AuthorUuid == -1">
              <div class="chat-box-system-header">
                <div class="chat-box-system-header-line"></div>
                <div class="chat-box-system-header-text">{{ message.Text }}</div>
                <div class="chat-box-system-header-line"></div>
              </div>
              <span class="chat-box-system-date">{{ message.Date }}</span>
            </div>
          </div>
        </div>
        <div class="admin-action" v-if="getReportData.isAdmin && getCurrentReport.type == 'report'">
          <div class="admin-action-box" @click="adminAction(item.id)" v-for="(item, index) in adminActions"
            :key="index">
            {{ item.text }}
          </div>
        </div>
        <div v-if="getCurrentReport.type == 'report'" class="send">
          <input class="send-input" v-model="this.getReportData.input" type="text" placeholder="Напишите сообщение">
          <div class="send-action" @click="sendMessage()">
            <img class="send-action-img" src="../assets/report/send.svg" alt="">
          </div>
        </div>
        <div class="advertisement"
          v-if="getCurrentReport.type == 'moderation' && getCurrentReport.subType == 'advertisement'">
          <div class="advertisement-box">
            <div class="advertisement-box-header">объявление</div>
            <div class="advertisement-box-text">{{ getCurrentReport.text }}</div>
            <div class="advertisement-box-date">{{ getCurrentReport.date }} {{ getCurrentReport.time }}</div>
          </div>
          <div class="advertisement-btns">
            <div class="advertisement-btns-box" @click="actionAdvertisement(true)">Принять</div>
            <div class="advertisement-btns-box" @click="actionAdvertisement(false)">Отклонить</div>
          </div>
        </div>
        <div class="changeLogo"
          v-if="getCurrentReport.type == 'moderation' && getCurrentReport.subType == 'changeLogo'">
          <div class="changeLogo-logos">
            <img class="changeLogo-logos-logo changeLogo-logos-old" :src="getCurrentReport.oldLogo" alt="">
            <img class="changeLogo-logos-logo changeLogo-logos-new" :src="getCurrentReport.newLogo" alt="">
          </div>
          <div class="changeLogo-header">
            <div class="changeLogo-header-title">{{ getCurrentReport.text }}</div>
            <div class="changeLogo-header-description">хочет изменить свой логотип</div>
          </div>
          <div class="changeLogo-btns">
            <div class="changeLogo-btns-box" @click="actionChangeLogo(true)">Принять</div>
            <div class="changeLogo-btns-box" @click="actionChangeLogo(false)">Отклонить</div>
          </div>
        </div>
      </div>
      <div v-else class="panelMenu_conteiner_content-report__conteiner-noselect">
        <svg width="12.5vh" height="13.7vh" viewBox="0 0 125 137" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M25.5879 12.3995L83.7475 113.623H67.6667L39.25 135.036C32.8637 139.848 23.75 135.27 23.75 127.249V113.549C10.7446 112.555 0.5 101.638 0.5 88.3171V37.7052C0.5 24.3841 10.7446 13.467 23.75 12.473C24.3569 12.4267 24.9697 12.4019 25.5879 12.3995Z"
            fill="white" fill-opacity="0.5" />
          <path
            d="M26.85 2.80383C26.3364 1.90989 26.6412 0.766825 27.5308 0.250712C28.4204 -0.265401 29.558 0.0408834 30.0716 0.934817L36.7011 12.473L94.8185 113.623L97.9616 119.093C98.4752 119.987 98.1704 121.13 97.2808 121.647C96.3912 122.163 95.2536 121.856 94.74 120.962L26.85 2.80383Z"
            fill="white" fill-opacity="0.5" />
          <path
            d="M99.3125 113.623C112.571 113.623 123.437 103.33 124.427 90.2637C124.475 89.6212 124.5 88.972 124.5 88.3171V37.7052C124.5 23.7291 113.223 12.3993 99.3125 12.3993L36.7011 12.473L94.8185 113.623H99.3125Z"
            fill="white" fill-opacity="0.5" />
        </svg>
        <span>Для ответа на обращение, выберите любой элемент из левого
          списка</span>
      </div>
    </div>
  </div>
</template>
