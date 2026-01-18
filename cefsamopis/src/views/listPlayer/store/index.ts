export interface Player_Type {
  Name: string,
  StaticId: number,
  Family: string,
  Lvl: number,
  Id: number,
  Fraction: string,
  Session: string
}

export interface State {
  list: Player_Type[];
}

export default {
  state: {
    list: []
  } as State,
  getters: {
    getListPlayer: (s: State) => s.list,
  },

  mutations: {
    loadListPlayer(state: State, list: Player_Type[]) {
      state.list = list;
    },
    updateListPlayer(state, list) {
      state.list = list;
    },
  },

  actions: {
    loadListPlayer({ commit }, list) {
      commit('updateListPlayer', list);
    },
  },
};
