import { BattlePass_Type, BattlePassList_type, BattlePassQuests_type, BattlePassRating_type } from "@/typings/typings";

export interface State {
  playerData: any,
  reportData: any,
  battlePassData: BattlePass_Type,
  forbesData: any,
  settingsData: any,
}

export default {
  state: {
    playerData: {
      uuid: 12345,
      login: "Pavel Void2",
      social: "Pavel Void1",
      Name: "Pavel Void3",
      lvl: 12,
      exp: 10,
      coins: "34500",
      money: 100000,
      cars: [
        {
          name: "Mercedes E-Class 111",
          type: "fuel",
          number: "AA777AAA",
          model: "me200",
          spec: [
            {
              title: 'Турбо',
              description: 'Стоит'
            },
            {
              title: 'Гоночные диски',
              description: 'Стоит'
            },
            {
              title: 'Нитро',
              description: 'Не стоит'
            }
          ],
          eng: [
            {
              title: 'Двигатель',
              description: '90%'
            },
            {
              title: 'Подвеска',
              description: '90%'
            },
            {
              title: 'Коробка',
              description: '90%'
            },
            {
              title: 'Багажник',
              description: '90%'
            },
            {
              title: 'Трансмиссия',
              description: '90%'
            },

          ]
        },
        {
          name: "Mercedes E-Class 500 Electro",
          type: "electro",
          number: "Void",
          model: "me200",
        },
        {
          name: "Mercedes E-Class 222",
          type: "fuel",
          number: "Void",
          model: "me200",
        },
        {
          name: "Mercedes E-Class 300 Electro",
          type: "electro",
          number: "Void",
          model: "me200",
        },
        {
          name: "Mercedes E-Class 333",
          type: "fuel",
          number: "Void",
          model: "me200",
        },
        {
          name: "Mercedes E-Class 600 Electro",
          type: "electro",
          number: "Void",
          model: "me200",
        },
      ],
      fraction: {
        name: "Los-Santos Police Department",
        rank: "Deputy Chief (13)"
      },
      work: {
        name: 'Шахтер',
        lvl: 1,
      },
      biz: {
        name: '24/7',
        district: "Вайнвуд-хиллз",
        street: "Ричманд стрит",
      },
      house: {
        name: "Квартира №66",
        garage: 2,
        district: "Вайнвуд-хиллз",
        street: "Ричманд стрит",
      },
      license: [
        {
          uuid: 0,
          img: 'drive',
          text: 'Водительское удостоверение'
        },
      ],
      kills: 13,
      death: 14,
      friends: 12,
      dateRegister: "01:06:2024",
      arrests: 0,
      blcks: 0,
      warns: 0,
      allMoneyConvert: 12000000,
      skillsData: [
        {
          title: "Выносливость",
          description:
            "способность организма к продолжительному выполнению какой-либо работы без заметного снижения работоспособности, а также его восстановлению.",
          currentExp: 20,
          maxExp: 1000,
          currentLvl: 3,
        },
        {
          title: "Выносливость",
          description:
            "способность организма к продолжительному выполнению какой-либо работы без заметного снижения работоспособности, а также его восстановлению.",
          currentExp: 20,
          maxExp: 1000,
          currentLvl: 3,
        },
        {
          title: "Выносливость3",
          description:
            "способность организма к продолжительному выполнению какой-либо работы без заметного снижения работоспособности, а также его восстановлению.",
          currentExp: 20,
          maxExp: 1000,
          currentLvl: 3,
        },
        {
          title: "Выносливость2",
          description:
            "способность организма к продолжительному выполнению какой-либо работы без заметного снижения работоспособности, а также его восстановлению.",
          currentExp: 20,
          maxExp: 1000,
          currentLvl: 3,
        },
      ],
      cases: [
        {
          id: 0,
          count: 12,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          name: "Обычный кейс",
          price: 200,
          items: [
            {
              "id": 0,
              "name": "Mercedes E-Class 200",
              "rarity": "relic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png",
              "sellPrice": 200,
              "engType": 0
            },
            {
              "id": 1,
              "name": "Mercedes E-Class 200",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png",
              "sellPrice": 200,
              "engType": 0
            },
            {
              "id": 2,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "uncommon",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png",
              "sellPrice": 200,
              "engType": 1
            },
            {
              "id": 3,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "epic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png",
              "sellPrice": 200,
              "engType": 1
            },
            {
              "id": 4,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png",
              "sellPrice": 200,
              "engType": 0
            },
          ],
        },
        {
          id: 1,
          count: 23,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          name: "Обычный кейс 2",
          price: 300,
          items: [
            {
              "id": 0,
              "name": "Mercedes E-Class 200",
              "rarity": "relic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 1,
              "name": "Mercedes E-Class 200",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 2,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "uncommon",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 1
            },
            {
              "id": 3,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "relic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 1
            },
            {
              "id": 4,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 5,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "uncommon",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 6,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "relic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 7,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "epic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 8,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 9,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 10,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "epic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 11,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "uncommon",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 12,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 13,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 14,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "epic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 15,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 16,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 17,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "legendary",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 18,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "common",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            },
            {
              "id": 19,
              "name": "Mercedes sasdas asdasdas",
              "rarity": "epic",
              "img": "https://cdn.majestic-files.com/img/vehicles/supervolito.png", sellPrice: 200,
              "engType": 0
            }
          ],
        },
      ],
      clothes: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'shoes',
          rarity: 'common',
          name: "Футболка (черная)",
          price: 300,
          gender: 'male',
          discount: 25,
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'shoes',
          rarity: 'uncommon',
          name: "Футболка (черная)",
          price: 400,
          gender: 'female',
          discount: 0,
        },
        {
          id: 2,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'tops',
          rarity: 'epic',
          name: "Футболка (черная)",
          price: 500,
          gender: 'male',
          discount: 25,
        },
        {
          id: 3,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'tops',
          rarity: 'legendary',
          name: "Футболка (черная)",
          price: 600,
          gender: 'male',
          discount: 0,
        },
        {
          id: 4,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'tops',
          rarity: 'relic',
          name: "Футболка (черная)",
          price: 700,
          gender: 'male',
          discount: 25,
        },
      ],
      currency: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          name: "100 000$",
          price: 10000,
          discount: 0,
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          name: "100 000$",
          price: 10000,
          discount: 25,
        },
      ],
      vehicles: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 0,
          rarity: 'common',
          name: "Mercedes E-Class 200",
          price: 300,
          discount: 0,
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 1,
          rarity: 'uncommon',
          name: "Mercedes E-Class 200",
          price: 400,
          discount: 25,
        },
        {
          id: 2,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 0,
          rarity: 'epic',
          name: "Mercedes E-Class 200",
          price: 500,
          discount: 25,
        },
        {
          id: 3,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 1,
          rarity: 'legendary',
          name: "Mercedes E-Class 200",
          price: 600,
          discount: 25,
        },
        {
          id: 4,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 0,
          rarity: 'relic',
          name: "Mercedes E-Class 200",
          price: 700,
          discount: 25,
        },
      ],
      personages: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша реклама, окей?",
          price: 100000000,
          discount: 0,
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша реклама, окей?",
          price: 100000000,
          discount: 25,
        },
      ],
      animations: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша анимация, окей?",
          price: 100000000,
          discount: 0,
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша анимация, окей?",
          price: 100000000,
          discount: 25,
        },
      ],
      premium: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Bronze VIP",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Bronze VIP",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 2,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Bronze VIP",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 3,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Bronze VIP",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
      ],
      startPack: [
        {
          id: 0,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Новичок",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 1,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Бывалый",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 2,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Легенда",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
        {
          id: 3,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "История",
          price: 1000,
          advantages: ['Преимущество 1', 'Преимущество 2', 'Преимущество 3', 'Преимущество 4', 'Преимущество 5', 'Преимущество 6'],
        },
      ],
      items: [
        {
          id: 0,
          category: 'Animation',
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша анимация, окей?",
          price: 100000000,
          discount: 0,
        },
        {
          id: 1,
          category: 'Personages',
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Здесь может быть ваша реклама, окей?",
          price: 100000000,
          discount: 0,
        },
        {
          id: 2,
          category: 'Vehicle',
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          engineType: 0,
          rarity: 'common',
          name: "Mercedes E-Class 200",
          price: 300,
          discount: 25,
        },
        {
          id: 3,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          category: 'Currency',
          rarity: 'common',
          name: "100 000$",
          price: 10000,
          discount: 25,
        },
        {
          id: 4,
          category: 'Clothes',
          img: 'https://cdn.majestic-files.com/img/vehicles/supervolito.png',
          type: 'shoes',
          rarity: 'common',
          name: "Футболка (черная)",
          price: 300,
          gender: 'male',
          discount: 25,
        },
        {
          id: 5,
          category: 'Case',
          count: 12,
          img: 'https://cdn.majestic-files.com/img/vehicles/zentorno.png',
          name: "Обычный кейс",
          price: 200,
          items: [],
        }
      ],
      details: [
        {
          title: 'Таблица',
          list: [
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: true,
            },
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: false,
            },
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: true,
            },
          ]
        },
        {
          title: 'Таблица',
          header: ['Дата и время', 'Операция', 'Статус'],
          list: [
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: true,
            },
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: false,
            },
            {
              date: '07.06.2024 20:00',
              text: 'Пополнение с QIWI (200 коинов)',
              state: true,
            },
          ]
        },
      ]
    },
    reportData: {
      isAdmin: true,
      input: "",
      reports: [
        {
          uuid: 123,
          type: 'report',
          Admin: -1,
          Author: {
            uuid: 12345,
            name: 'Pavel Void',
            avatar: 'https://a.rsg.sc/n/bandanchek',
          },
          date: '24.04.2024',
          time: '16:54',
          IsClosed: true,
          ChatMessages: [
            {
              AuthorUuid: 12345,
              IsAdmin: false,
              Text: "Здравствуйте если нету работы киллера если другие игроки дают мне заказы на убийства я ведь могу от себя так работать?",
              Avatar: 'https://a.rsg.sc/n/bandanchek',
              Date: '24.04.2024 16:54',
            },
            {
              AuthorUuid: 54321,
              IsAdmin: true,
              Text: "Сейчас проверю ",
              Avatar: 'https://a.rsg.sc/n/bandanchek',
              Date: '24.04.2024 16:54',
            },
            {
              AuthorUuid: -1,
              Text: "Администратор телепортировался",
              Date: '24.04.2024 16:54'
            },
          ],
        },
        {
          uuid: 421,
          type: 'moderation',
          subType: 'advertisement',
          Author: {
            uuid: 12345,
            name: 'Pavel Void',
            avatar: 'https://a.rsg.sc/n/bandanchek',
          },
          text: 'Здравствуйте если нету работы киллера если другие игроки дают мне заказы на убийства я ведь могу от себя так работать? ',
          date: '24.04.2024',
          time: '16:54',
          IsClosed: true,
        },
        {
          uuid: 12543,
          type: 'moderation',
          subType: 'changeLogo',
          Author: {
            uuid: 12345,
            name: 'Pavel Void',
            avatar: 'https://a.rsg.sc/n/bandanchek',
          },
          oldLogo: 'https://a.rsg.sc/n/bandanchek',
          newLogo: 'https://a.rsg.sc/n/bandanchek',
          text: 'Apple Family #123',
          date: '24.04.2024 16:54',
          time: '16:54',
          IsClosed: true,
        },
      ],
      stats: {
        list: [
          {
            title: 'Среднее время ответа',
            description: '150 с.',
          },
          {
            title: 'Среднее время ответа',
            description: '150 с.',
          },
          {
            title: 'Среднее время ответа',
            description: '150 с.',
          },
          {
            title: 'Среднее время ответа',
            description: '150 с.',
          },
        ],
        charts: [
          {
            title: 'График репортов',
            week: [
              { text: '01.05', value: 300 },  // Понедельник
              { text: '02.05', value: 600 },  // Вторник
              { text: '03.05', value: 700 },  // Среда
              { text: '04.05', value: 800 },  // Четверг
              { text: '05.05', value: 1200 }, // Пятница (увеличение перед выходными)
              { text: '06.05', value: 1500 }, // Суббота (выходной, высокий уровень)
              { text: '07.05', value: 1400 }, // Воскресенье (выходной, немного снижение)
            ]
          },
          {
            title: 'График репортов',
            week: [
              { text: '01.05', value: 500 },  // Понедельник
              { text: '03.05', value: 700 },  // Среда
              { text: '04.05', value: 800 },  // Четверг
              { text: '05.05', value: 1200 }, // Пятница (увеличение перед выходными)
              { text: '06.05', value: 1500 }, // Суббота (выходной, высокий уровень)
              { text: '07.05', value: 1400 }, // Воскресенье (выходной, немного снижение)
            ]
          },
        ]
      }
    },
    battlePassData: {
      currentExp: 10200,
      ending: 32,
      freeExp: {
        exp: 250,
        time: 50,
      },
      quests: {
        list: [
          {
            id: 0,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 800,
              need: 1000,
            },
          },
          {
            id: 1,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 750,
              need: 1000,
            },
          },
          {
            id: 2,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 250,
              need: 1000,
            },
          },
          {
            id: 3,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 425,
              need: 1000,
            },
          },
          {
            id: 4,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 867,
              need: 1000,
            },
          },
          {
            id: 5,
            award: 2000,
            title: 'Название задания',
            description: 'Двухстрочное описание, Двухстрочное описание, Двухстрочное описание, Двухстрочное описание',
            progress: {
              current: 150,
              need: 1000,
            },
          },
        ],
        unical: {
          id: 10,
          award: 2000,
          update: 6,
          title: 'Название задания',
          description: 'Двухстрочное описание, влавыплтавтпа твпыат платвыпжаво ытпрооавыптож тыавжптд авытп таывжоптж',
          progress: {
            current: 80,
            need: 100,
          }
        }
      },
      rating: [
        {
          position: {
            value: 1,
            state: 1,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 2,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 3,
            state: 3,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
        {
          position: {
            value: 4,
            state: 2,
          },
          name: 'Pavel Void',
          id: 555555,
          lvl: 4,
          lvlPass: 14,
          quests: 23,
        },
      ],
      list: [
        {
          lvl: 1,
          exp: 1400,
          free: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          },
          premium: {
            type: 'standart',
            img: 'bmw',
            count: 2,
            text: 'Mercedes E-Class 200',
            take: false,
          }
        },
        {
          lvl: 2,
          exp: 2200,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 1,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 2,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 3,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 3,
          exp: 3500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 4,
          exp: 4000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 5,
          exp: 4500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 6,
          exp: 5000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 7,
          exp: 6500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 8,
          exp: 7000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 9,
          exp: 7500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 10,
          exp: 10000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 11,
          exp: 11500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 12,
          exp: 12000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 13,
          exp: 12500,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 14,
          exp: 13000,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
        {
          lvl: 15,
          exp: 2200,
          free: {
            type: 'zero',
          },
          premium: {
            type: 'multi',
            awards: [
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
              {
                id: 0,
                img: 'bmw',
                count: 2,
                take: false,
              },
            ]
          }
        },
      ]
    },
    forbesData: [
      {
        name: 'Pavel Void',
        id: 555555,
        lvl: 4,
        business: 'Магазин 24/7',
        family: 'Elison Admins',
        money: 131913990,
      }
    ],
    settingsData: {
      aim: [
        {
          uuid: 0,
          type: 'view',
          text: 'Вид прицела',
          viewScope: 'full',
        },
        {
          uuid: 1,
          type: 'toggle',
          text: 'Вид прицела',
          state: false,
        },
        {
          uuid: 2,
          type: 'toggle',
          text: 'Название категории',
          state: false,
        },
        {
          uuid: 3,
          type: 'progress',
          text: 'Название категории',
          progress: 100,
        },
        {
          uuid: 4,
          type: 'list',
          text: 'Название категории',
          selected: 0,
          list: ['Параметр 1', 'Параметр 2', 'Параметр 3', 'Параметр 4'],
        },
      ],
      bind: [
        {
          uuid: 1,
          text: 'Войс',
          keyCode: 78,
        },
        {
          uuid: 2,
          text: 'Инвентарь',
          keyCode: 9,
        },
        {
          uuid: 3,
          text: 'Оружие',
          keyCode: 49,
        },
        {
          uuid: 4,
          text: 'Двигатель',
          keyCode: 66,
        },
        {
          uuid: 5,
          text: 'Замок',
          keyCode: 76,
        },
      ],
      game: [
        {
          uuid: 1,
          text: 'Войс',
          state: false,
        },
        {
          uuid: 2,
          text: 'Облака',
          state: false,
        },
        {
          uuid: 3,
          text: 'Коллизию',
          state: false,
        },
        {
          uuid: 4,
          text: 'Игроки',
          state: false,
        },
        {
          uuid: 5,
          text: 'Авто вход',
          state: false,
        },
      ]
    }
  } as State,
  getters: {
    getPlayerData: (s: State) => s.playerData,
    getReportData: (s: State) => s.reportData,
    getBattlePassData: (s: State) => s.battlePassData,
    getForbesData: (s: State) => s.forbesData,
    getSettingsData: (s: State) => s.settingsData,
    // x2: (s: State) => s.x2,
  },
  mutations: {
    updateData(state: any, payload: any) {
      console.log(payload);
      
      if (Array.isArray(payload)) {
        payload.forEach((el) => {
          state.playerData[el.k] = el.v;
        });
      } else {
        state.playerData[payload.k] = payload.v;
      }
    },
    /// BattlePass
    // Изменение exp BattlePass
    setBPCurrentExp(state: State, exp: number) {
      state.battlePassData.currentExp = exp;
    },
    // Изменение бесплатного exp BattlePass
    setBPFreeExp(state: State, freeExp: { exp: number, time: number }) {
      state.battlePassData.freeExp = freeExp;
    },
    // Изменение времени окончания BattlePass
    setBPEnding(state: State, ending: number) {
      state.battlePassData.ending = ending;
    },
    // Изменение квестов BattlePass
    setBPQuests(state: State, quests: BattlePassQuests_type) {
      state.battlePassData.quests = quests;
    },
    // Изменение рейтинга BattlePass
    setBPRating(state: State, rating: BattlePassRating_type[]) {
      state.battlePassData.rating = rating;
    },
    // Изменение списка BattlePass
    setBPList(state: State, list: BattlePassList_type[]) {
      state.battlePassData.list = list;
    },

    /// Reports
    setCurrentReport(state: State, id: any) {
      console.log('setCurrentReport store', id);
      state.reportData.currentReport = id;
    },

    /// Персонаж
    // Получить login, social, name
    setLoginSocialName(state: State, data: {
      login: string,
      social: string,
      Name: string
    }) {
      state.playerData.login = data.login;
      state.playerData.social = data.social;
      state.playerData.Name = data.Name;
    },
    // Получить lvl,exp
    setLvlExp(state: State, data: {
      lvl: number,
      exp: number,
    }) {
      state.playerData.lvl = data.lvl;
      state.playerData.exp = data.exp;
    },
    // Получить uuid
    setUuid(state: State, data: {
      uuid: number,
    }) {
      state.playerData.uuid = data.uuid;
    },
    // Получить money
    setMoney(state: State, data: {
      money: number,
    }) {
      state.playerData.money = data.money;
    },
    // Получить coins
    setCoins(state: State, data: {
      coins: number,
    }) {
      state.playerData.coins = data.coins.toString();
    },
    // Получить house
    setHouse(state: State, data: {
      name: string,
      garage: number,
      district: string,
      street: string,
    } | null) {
      state.playerData.house = data;
    },
    // Получить business
    setBusiness(state: State, data: {
      name: string,
      district: string,
      street: string,
    } | null) {
      state.playerData.biz = data;
    },
    // Получить fraction
    setFraction(state: State, data: {
      name: string,
      rank: string,
    } | null) {
      state.playerData.fraction = data;
    },
    // Получить work
    setWork(state: State, data: {
      name: string,
      lvl: number,
    } | null) {
      state.playerData.work = data;
    },
    // Получить license
    setLicense(state: State, data: {
      uuid: number,
      img: string,
      text: string,
    }[]) {
      state.playerData.license = data;
    },


    /// Навыки
    // Получить общую информацию
    setSkillsInfo(state: State, data: {
      friends: number,
      dateRegister: string,
      arrests: number,
      blcks: number,
      kills: number,
      death: number,
      warns: number,
      allMoneyConvert: number
    }) {
      state.playerData.friends = data.friends;
      state.playerData.dateRegister = data.dateRegister;
      state.playerData.arrests = data.arrests;
      state.playerData.blcks = data.blcks;
      state.playerData.kills = data.kills;
      state.playerData.death = data.death;
      state.playerData.warns = data.warns;
      state.playerData.allMoneyConvert = data.allMoneyConvert;
    },
    // Получить список навыков
    setSkillsData(state: State, data: {
      title: string,
      description: string,
      currentExp: number,
      maxExp: number,
      currentLvl: number,
    }[]) {
      state.playerData.skillsData = data;
    },


    /// Машины
    // Получить список машин
    setCarsData(state: State, data: {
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
    }[]) {
      state.playerData.cars = data;
    },


    /// Список форбс
    // Данные списка форбс
    setForbesData(state: State, data: {
      name: string,
      id: number,
      lvl: number,
      business: string,
      family: string,
      money: number,
    }[]) {
      state.forbesData = data;
    },


    /// Настройки
    // Прицел
    setSettingsAim(state: State, data: {
      uuid: number,
      type: string,
      text: string,
      viewScope?: 'full' | 'half' | 'point',
      state?: boolean,
      selected?: number,
      list?: Array<string>,
    }[]) {
      state.settingsData.aim = data;
    },
    // Игра
    setSettingsGame(state: State, data: {
      uuid: number,
      type: string,
      text: string,
      state: boolean,
    }[]) {
      state.settingsData.game = data;
    },
    // Клавиши
    setSettingsBind(state: State, data: {
      uuid: number,
      text: string,
      keyCode: number,
    }[]) {
      state.settingsData.bind = data;
    },

    /// Магазин
    // Получить список кейсов
    setShopCases(state: State, data: {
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
    }[]) {
      state.playerData.cases = data;
    },
    // Получить список одежды
    setShopClothes(state: State, data: {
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
          rarity: "relic" | "legendary" | "uncommon" | "epic" | "common",
          name: string,
          price: number,
          gender: string,
          discount: number, // 0 - 100
        }
      ],
    }[]) {
      state.playerData.clothes = data;
    },
    // Получить список валют
    setShopCurrency(state: State, data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) {
      state.playerData.currency = data;
    },
    // Получить список транспорта
    setShopVehicles(state: State, data: {
      id: number,
      img: string,
      engineType: number,
      rarity: "relic" | "legendary" | "uncommon" | "epic" | "common",
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) {
      state.playerData.vehicles = data;
    },
    // Получить список персонаж
    setShopPersonages(state: State, data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) {
      state.playerData.personages = data;
    },
    // Получить список анимаций
    setShopAnimations(state: State, data: {
      id: number,
      img: string,
      name: string,
      price: number,
      discount: number, // 0 - 100
    }[]) {
      state.playerData.animations = data;
    },
    // Получить список премиум
    setShopPremium(state: State, data: {
      id: number,
      img: string,
      name: string,
      price: number,
      advantages: Array<string>,
    }[]) {
      state.playerData.premium = data;
    },
    // Получить список стартовые паки
    setShopStartPack(state: State, data: {
      id: number,
      img: string,
      name: string,
      price: number,
      advantages: Array<string>,
    }[]) {
      state.playerData.startPack = data;
    },
    // Получить детализцию
    setShopDetails(state: State, data: {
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
    }[]) {
      state.playerData.details = data;
    },
    // Получить предметы
    setShopItems(state: State, data: {
      id: number,
      category: 'Animation' | 'Personages' | 'Vehicle' | 'Currency' | 'Clothes' | 'Case',
      img: string,
      name: string,
      price: number,
      discount?: number,
      rarity?: "relic" | "legendary" | "uncommon" | "epic" | "common",
      gender?: 'male' | 'female',
      items?: [],
    }[]) {
      state.playerData.items = data;
    },

    /// Репорты
    // IsАдмин
    setReportAdmin(state: State, data: {
      state: boolean,
    }) {
      state.reportData.isAdmin = data.state;
    },
    // Получить репорты
    setReportData(state: State, data: {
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
    }[]) {
      state.reportData.reports = data;
    },
    // Получить статистику
    setReportStats(state: State, data: {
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
    }) {
      state.reportData.stats = data;
    },
    updateCars(state, cars) {
      state.playerData.cars = cars;
    },
    updateBiz(state, diz) {
      state.playerData.biz = diz;
    },
    updateHouse(state, house) {
      state.playerData.house = house;
    },
    updateFraction(state, faction) {
      state.playerData.fraction = faction;
    },
    updateWork(state, work) {
      state.playerData.work = work;
    },
  },

  actions: {
    updateData({ state }, payload) {
      console.error(payload);
    },

    loadCars({ commit }, cars) {
      commit('updateCars', cars);
    },

    loadBiz({ commit }, biz) {
      commit('updateBiz', biz);
    },

    loadHouse({ commit }, house) {
      commit('updateHouse', house);
    },

    loadFraction({ commit }, faction) {
      commit('updateFraction', faction);
    },

    loadWork({ commit }, work) {
      commit('updateWork', work);
    }
  },
};
