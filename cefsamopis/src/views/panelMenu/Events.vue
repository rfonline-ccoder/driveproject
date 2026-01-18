<template>
  <div></div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from '@/store';
import { BattlePassList_type, BattlePassQuests_type, BattlePassRating_type } from '@/typings/typings';

export default defineComponent({
  name: 'EventsPanelMenu',
  props: {
  },
  components: {
  },
  data() {
    return {
    }
  },
  created() {
    if (!window.mp) return

    // BattlePass
    window.mp.events.add('server::playerPanel:battlePass:currentExp', (currentExp: number) => {
      store.commit('setBPCurrentExp', currentExp);
    });

    window.mp.events.add('server::playerPanel:battlePass:ending', (ending: number) => {
      store.commit('setBPEnding', ending);
    });

    window.mp.events.add('server::playerPanel:battlePass:quests', (quests: BattlePassQuests_type) => {
      store.commit('setBPQuests', quests);
    });

    window.mp.events.add('server::playerPanel:battlePass:rating', (rating: BattlePassRating_type[]) => {
      store.commit('setBPRating', rating);
    });

    window.mp.events.add('server::playerPanel:battlePass:freeExp', (freeExp: { exp: number, time: number }) => {
      store.commit('setBPFreeExp', freeExp);
    });

    window.mp.events.add('server::playerPanel:battlePass:list', (list: BattlePassList_type[]) => {
      store.commit('setBPList', list);
    });

    // Персонаж
    // Получить login, social, name
    window.mp.events.add('server::playerPanel:character:loginSocialName', (data: {
      login: string,
      social: string,
      Name: string
    }) => {
      store.commit('setLoginSocialName', data);
    });
    // Получить lvl,exp
    window.mp.events.add('server::playerPanel:character:lvlExp', (data: {
      lvl: number,
      exp: number,
    }) => {
      store.commit('setLvlExp', data);
    });
    // Получить lvl,exp
    window.mp.events.add('server::playerPanel:character:uuid', (data: {
      uuid: number,
    }) => {
      store.commit('setUuid', data);
    });
    // Получить lvl,exp
    window.mp.events.add('server::playerPanel:character:money', (data: {
      money: number,
    }) => {
      store.commit('setMoney', data);
    });
    // Получить coins
    window.mp.events.add('server::playerPanel:character:coins', (data: {
      coins: number,
    }) => {
      store.commit('setCoins', data);
    });
    // Получить house
    window.mp.events.add('server::playerPanel:character:house', (data: {
      name: string,
      garage: number,
      district: string,
      street: string,
    } | null) => {
      store.commit('setHouse', data);
    });
    // Получить business
    window.mp.events.add('server::playerPanel:character:business', (data: {
      name: string,
      district: string,
      street: string,
    } | null) => {
      store.commit('setBusiness', data);
    });
    // Получить fraction
    window.mp.events.add('server::playerPanel:character:fraction', (data: {
      name: string,
      rank: string,
    } | null) => {
      store.commit('setFraction', data);
    });
    // Получить work
    window.mp.events.add('server::playerPanel:character:work', (data: {
      name: string,
      lvl: number,
    } | null) => {
      store.commit('setWork', data);
    });
    // Получить work
    window.mp.events.add('server::playerPanel:character:license', (data: {
      uuid: number,
      img: string,
      text: string,
    }[]) => {
      store.commit('setLicense', data);
    });


    /// Навыки
    // Общая информация
    window.mp.events.add('server::playerPanel:skills:info', (data: {
      friends: number,
      dateRegister: string,
      arrests: number,
      blcks: number,
      kills: number,
      death: number,
      warns: number,
      allMoneyConvert: number
    }) => {
      store.commit('setSkillsInfo', data);
    });
    // Список навыков
    window.mp.events.add('server::playerPanel:skills:data', (data: {
      title: string,
      description: string,
      currentExp: number,
      maxExp: number,
      currentLvl: number,
    }[]) => {
      store.commit('setSkillsData', data);
    });


    /// Cars
    // Список машин
    window.mp.events.add('server::playerPanel:cars:data', (data: {
      name: string,
      type: string,
      number: string,
      model: string,
      spec: [
        {
          title: string,
          description: string
        }
      ],
      eng: [
        {
          title: string,
          description: string
        }
      ]
    }[]) => {
      store.commit('setCarsData', data);
    });


    /// Список форбс
    // Данные списка форбс
    window.mp.events.add('server::playerPanel:forbes:data', (data: {
      name: string,
      id: number,
      lvl: number,
      business: string,
      family: string,
      money: number,
    }[]) => {
      store.commit('setForbesData', data);
    });


    /// Настройки
    // Настройки прицела
    window.mp.events.add('server::playerPanel:settings:aim', (data: {
      uuid: number,
      type: string,
      text: string,
      viewScope?: 'full' | 'half' | 'point',
      state?: boolean,
      selected?: number,
      list?: Array<string>,
    }[]) => {
      store.commit('setSettingsAim', data);
    });
    // Настройки игры
    window.mp.events.add('server::playerPanel:settings:game', (data: {
      uuid: number,
      type: string,
      text: string,
      state: boolean,
    }[]) => {
      store.commit('setSettingsGame', data);
    });
    // Настройки клавиш
    window.mp.events.add('server::playerPanel:settings:bind', (data: {
      uuid: number,
      text: string,
      keyCode: number,
    }[]) => {
      store.commit('setSettingsBind', data);
    });


    /// Магазин
    // Получить кейсы
    window.mp.events.add('server::playerPanel:shop:cases', (data: {
      id: number,
      count: number,
      img: string,
      name: string,
      price: number,
      items: [
        {
          "id": number,
          "name": string,
          "rarity": "relic" | "legendary" | "uncommon" | "epic" | "common",
          "img": string,
          "sellPrice": number,
          "engType": 0 | 1
        }
      ],
    }[]) => {
      store.commit('setShopCases', data);
    });
    // Получить одежду
    window.mp.events.add('server::playerPanel:shop:clothes', (data: {
      id: number,
      count: number,
      img: string,
      name: string,
      price: number,
      items: [
        {
          id: number,
          img: string,
          type: string,
          rarity: string,
          name: string,
          price: number,
          gender: string,
          discount: number, // 0 - 100
        }
      ],
    }[]) => {
      store.commit('setShopClothes', data);
    });
    // Получить список валют
    window.mp.events.add('server::playerPanel:shop:currency', (data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) => {
      store.commit('setShopCurrency', data);
    });
    // Получить список машин
    window.mp.events.add('server::playerPanel:shop:vehicles', (data: {
      id: number,
      img: string,
      engineType: number,
      rarity: "relic" | "legendary" | "uncommon" | "epic" | "common",
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) => {
      store.commit('setShopVehicles', data);
    });
    // Получить список для персонажа
    window.mp.events.add('server::playerPanel:shop:personages', (data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) => {
      store.commit('setShopPersonages', data);
    });
    // Получить список анимаций
    window.mp.events.add('server::playerPanel:shop:animations', (data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) => {
      store.commit('setShopAnimations', data);
    });
    // Получить список премиум
    window.mp.events.add('server::playerPanel:shop:premium', (data: {
      id: number,
      img: string,
      name: string,
      price: number,
      advantages: Array<string>,
    }[]) => {
      store.commit('setShopPremium', data);
    });
    // Получить список стартовые наборы
    window.mp.events.add('server::playerPanel:shop:startPack', (data: {
      id: number,
      img: string,
      name: string,
      price: number,
      advantages: Array<string>,
    }[]) => {
      store.commit('setShopStartPack', data);
    });
    // Получить детализацию
    window.mp.events.add('server::playerPanel:shop:details', (data: {
      title: number,
      list: [
        {
          date: string,
          text: string,
          state: boolean,
        },
        {
          date: string,
          text: string,
          state: boolean,
        },
        {
          date: string,
          text: string,
          state: boolean,
        },
      ]
    }[]) => {
      store.commit('setShopDetails', data);
    });
    // Получить предметы
    window.mp.events.add('server::playerPanel:shop:items', (data: {
      id: number,
      category: 'Animation' | 'Personages' | 'Vehicle' | 'Currency' | 'Clothes' | 'Case',
      img: string,
      name: string,
      price: number,
      discount?: number,
      rarity?: "relic" | "legendary" | "uncommon" | "epic" | "common",
      gender?: 'male' | 'female',
      items?: [],
    }[]) => {
      store.commit('setShopItems', data);
    });

    /// Репорт
    // IsAdmin
    window.mp.events.add('server::playerPanel:reports:admin', (data: {
      state: boolean,
    }) => {
      store.commit('setReportAdmin', data);
    });
    // Reports
    window.mp.events.add('server::playerPanel:reports:data', (data: {
      uuid: number,
      type: 'moderation' | 'report',
      subType?: 'advertisement | changeLogo',
      Admin?: number,
      date: string,
      time: string,
      IsClosed: boolean,
      Author: {
        uuid: number,
        name: string,
        avatar: string,
      },
      ChatMessages?: {
        AuthorUuid: number,
        IsAdmin?: boolean,
        Text: string,
        Date: string,
        Avatar?: string,
      }[],
      text?: string,
      oldLogo?: string,
      newLogo?: string,
    }[]) => {
      store.commit('setReportData', data);
    });
    // Stats
    window.mp.events.add('server::playerPanel:reports:stats', (data: {
      list: {
        title: string,
        description: string,
      }[],
      charts: {
        title: string,
        week: [
          { text: string, value: number },
        ]
      }[],
    }) => {
      store.commit('setReportStats', data);
    });
    // Current Report
    window.mp.events.add('server::playerPanel:reports:currentReport', (data: {
      id: number,
    }) => {
      store.commit('setCurrentReport', data.id);
    });
  },
  computed: {
  },
  methods: {
  }
});
</script>
