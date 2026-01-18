<script>
export default {
  name: 'PanelMenuSkills',
  data() {
    return {
      contextData: {
        isActive: false,
        style: {
          left: 0,
          top: 0,
        },
        title: "",
        description: "",
      },
    };
  },
  props: {
    playerData: {
      type: Object,
      required: true,
    },
  },
  computed: {
    statsData() {
      return [
        {
          title: "Возраст",
          value: this.playerData.lvl,
        },
        {
          title: "Количество друзей",
          value: this.playerData.friends,
        },
        {
          title: "Дата регистрации",
          value: this.playerData.dateRegister,
        },
        {
          title: "Аресты",
          value: this.playerData.arrests,
        },
        {
          title: "Блокировки",
          value: this.playerData.blcks,
        },
        {
          title: "Убийства / Смерти",
          value: `${this.playerData.kills} / ${this.playerData.death}`,
        },
        {
          title: "Варны",
          value: this.playerData.warns,
        },
        {
          title: "Всего заработал",
          value: this.moneyConvert(this.playerData.allMoneyConvert) + " " + "$",
        },
      ];
    },
  },
  methods: {
    moneyConvert(x) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    },
    openInfoMenu(e, title, description) {
      this.contextData.isActive = true;
      this.contextData.title = title;
      this.contextData.description = description;

      const screenWidth = window.innerWidth;
      const tooltipWidth = 400;

      let left = e.clientX - 20;
      let top = e.clientY - 1;

      // Проверка, выходит ли окно за правую границу экрана
      if (left + tooltipWidth > screenWidth) {
        left = e.clientX - tooltipWidth;
      }

      this.contextData.style = {
        left: `${left}px`,
        top: `${top}px`,
      };
    },
  },
};
</script>

<template>
  <div class="panelMenu_conteiner_content-skills">
    <div class="panelMenu_conteiner_content-skills_data">
      <span>Информация</span>
      <div class="panelMenu_conteiner_content-skills_data-list">
        <div class="panelMenu_conteiner_content-skills_data-list_item" v-for="(item, index) in statsData" :key="index">
          <a>{{ item.title }}</a>
          <p>{{ item.value }}</p>
        </div>
      </div>
    </div>

    <div class="panelMenu_conteiner_content-skills_conteiner">
      <div class="panelMenu_conteiner_content-skills_conteiner-item" v-for="(item, index) in this.playerData.skillsData" :key="index">
        <div class="panelMenu_conteiner_content-skills_conteiner-item_header">
          <p>{{ item.title }}</p>
          <div style="z-index: 1" class="panelMenu_conteiner_content-skills_conteiner-item_header-info"
            @mouseenter="openInfoMenu($event, item.title, item.description)" @mouseleave="contextData.isActive = false">
            <svg width="1.6vh" height="1.6vh" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM7.11111 12C7.11111 11.5091 7.50908 11.1111 8 11.1111C8.49092 11.1111 8.88889 11.5091 8.88889 12C8.88889 12.4909 8.49092 12.8889 8 12.8889C7.50908 12.8889 7.11111 12.4909 7.11111 12ZM5.55556 5.77778C5.55556 4.42775 6.64997 3.33333 8 3.33333C9.35003 3.33333 10.4444 4.42775 10.4444 5.77778C10.4444 6.67622 10.18 7.17693 9.51009 7.8743L9.23991 8.14916C8.78666 8.61755 8.66667 8.85439 8.66667 9.33333C8.66667 9.70152 8.36819 10 8 10C7.63181 10 7.33333 9.70152 7.33333 9.33333C7.33333 8.43489 7.59782 7.93419 8.26768 7.23681L8.53786 6.96195C8.99112 6.49356 9.11111 6.25673 9.11111 5.77778C9.11111 5.16413 8.61365 4.66667 8 4.66667C7.4247 4.66667 6.95153 5.10389 6.89463 5.66417L6.8828 5.86824C6.83866 6.19364 6.55973 6.44444 6.22222 6.44444C5.85403 6.44444 5.55556 6.14597 5.55556 5.77778Z"
                fill="white" fill-opacity="0.5" />
            </svg>
          </div>
        </div>
        <div class="panelMenu_conteiner_content-skills_conteiner-item_data">
          <div class="panelMenu_conteiner_content-skills_conteiner-item_data-text">
            <a>{{ item.currentLvl }} уровень</a>
            <p>
              {{ item.currentExp }} <b>/ {{ item.maxExp }} EXP</b>
            </p>
          </div>
          <div class="panelMenu_conteiner_content-skills_conteiner-item_data-line">
            <div class="panelMenu_conteiner_content-skills_conteiner-item_data-line_progress"></div>
          </div>
        </div>
      </div>
    </div>

    <transition name="fade">
      <div class="panelMenu_conteiner_content-skills_infoMenu" v-if="contextData.isActive"
        :style="{ left: contextData.style.left, top: contextData.style.top }">
        <a>{{ contextData.title }}</a>
        <p>{{ contextData.title }} - {{ contextData.description }}</p>
      </div>
    </transition>
  </div>
</template>
