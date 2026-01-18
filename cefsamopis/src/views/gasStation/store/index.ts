export interface Fuel_Type {
  id: number,
  type: string,
  text: string,
  class: string,
  perLiter: number
}

export interface State {
  liter: number,
  pay: null | string,
  selectedFuel: number,
  fuels: Fuel_Type[],
}

export default {
  state: {
    liter: 0,
    pay: '',
    selectedFuel: -1,
    fuels: [
      {
        id: 0,
        type: 'P95',
        text: "95",
        class: 'Эконом',
        perLiter: 1500,
      },
      {
        id: 1,
        type: 'P98',
        text: "98",
        class: 'Медиум',
        perLiter: 2000,
      },
      {
        id: 2,
        type: 'Electro',
        text: "EL",
        class: 'Электро',
        perLiter: 2500,
      },
      {
        id: 3,
        type: 'Diesel',
        text: "DT",
        class: 'Дизель',
        perLiter: 3000,
      },
    ]
  } as State,
  getters: {
    getLiter: (s: State) => s.liter,
    getPay: (s: State) => s.pay,
    getFuel: (s: State) => s.selectedFuel,
    getFuels: (s: State) => s.fuels,
  },
  mutations: {
    setGasStationLiter(state: State, liter: number) {
      state.liter = liter;
    },
    setGasStationPay(state: State, pay: string) {
      state.pay = pay;
    },
    setGasStationFuel(state: State, fuel: number) {
      state.selectedFuel = fuel;
    },
    setGasStationFuels(state: State, fuels: Fuel_Type[]) {
      state.fuels = fuels;
    },
  },
  actions: {},
};
