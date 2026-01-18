import { createStore } from 'vuex'
import gasStation from "@/views/gasStation/store/index";
import hud from "@/views/Hud/store/index"
import panelMenu from "@/views/panelMenu/store/index"
import listPlayer from "@/views/listPlayer/store/index"
import killList from "@/views/killList/store/index"
import globalStore from "@/store/stores"

export default createStore({
  state: {
  },
  getters: {
  },
  mutations: {
  },
  actions: {
  },
  modules: {
    hud,
    panelMenu,
    listPlayer,
    killList,
    gasStation,
    globalStore
  }
})
