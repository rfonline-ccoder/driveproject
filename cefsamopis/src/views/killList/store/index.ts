export interface Kill_Type {
  KillerName: string,
  KillerStatic: number,
  Weapon: string,
  KilledName: string,
  KilledStatic: number
}

export interface State {
  list: Kill_Type[];
}

export default {
  state: {
    list: [
      // {
      //   killer: 'Taple Light',
      //   static: 222,
      //   weapon: 'HeavySniperMk2',
      //   id: 231,
      //   murdered: 'Taple Light',
      // },
    ]
  } as State,
  getters: {
    getKillerList: (s: State) => s.list,
  },
  mutations: {
    setKillerList(state: State, list: Kill_Type[]) {
      state.list = list;
    },

    updateListKills(state, list) {
      state.list = list;
    },
  },
  actions: {
    loadListKills({ commit }, list) {
      commit('updateListKills', list);
    },
  },
};
