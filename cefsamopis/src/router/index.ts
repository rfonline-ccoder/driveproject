/* eslint-disable */
import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
import Intro from '../views/Intro/Intro.vue'
import Auth from '@/views/Auth/Auth.vue'
import GasStation from '@/views/gasStation/GasStation.vue'
import ListPlayer from '@/views/listPlayer/ListPlayer.vue'
import KiillList from '@/views/killList/KiillList.vue'

import CreateCharacter from '@/views/CreateCharacter/CreateCharacter.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/playerpanel/user'
  },
  {
    path: '/intro',
    name: 'Vintro',
    component: Intro
  },
  {
    path: '/auth', 
    name: 'VAuth',
    component: Auth
  },
  {
    path: '/create-character',
    name: 'VCreateCharacter',
    component: CreateCharacter
  },
  {
    path: '/listPlayer',
    name: 'VListPlayer',
    component: ListPlayer
  },
  {
    path: '/killList',
    name: 'VKillList',
    component: KiillList
  },
  {
    path: '/gasStation',
    name: 'VGasStation',
    component: GasStation
  },
  {
    name: "PlayerPanel",
    path: "/playerpanel",
    component: ()=> import("@/views/panelMenu/index.vue"),
    children: [
      {
        name: "PP_User",
        path: "/playerpanel/user",
        component: () => import("@/views/panelMenu/pages/user.vue")
      },
      {
        name: "PP_Skills",
        path: "/playerpanel/skills",
        component: () => import("@/views/panelMenu/pages/skills.vue")
      },
      {
        name: "PP_Cars",
        path: "/playerpanel/cars",
        component: () => import("@/views/panelMenu/pages/cars/cars.vue")
      },
      {
        name: "PP_Shop",
        path: "/playerpanel/shop",
        component: () => import("@/views/panelMenu/pages/shop/shop.vue"),
        children: [
          {
            name:"PP_Shop_Cases",
            path: "/playerpanel/shop/cases",
            component: () => import("@/views/panelMenu/pages/shop/subpages/cases/cases.vue"),
          },
          {
            name:"PP_Shop_Caseopen",
            path: "/playerpanel/shop/caseopen",
            component: () => import("@/views/panelMenu/pages/shop/subpages/caseopen/caseopen.vue"),
          },
          {
            name:"PP_Shop_Clothes",
            path: "/playerpanel/shop/clothes",
            component: () => import("@/views/panelMenu/pages/shop/subpages/clothes/clothes.vue"),
          },
          {
            name:"PP_Shop_Currency",
            path: "/playerpanel/shop/currency",
            component: () => import("@/views/panelMenu/pages/shop/subpages/currency/currency.vue"),
          },
          {
            name:"PP_Shop_Vehicles",
            path: "/playerpanel/shop/vehicles",
            component: () => import("@/views/panelMenu/pages/shop/subpages/vehicles/vehicles.vue"),
          },
          {
            name:"PP_Shop_Personages",
            path: "/playerpanel/shop/personages",
            component: () => import("@/views/panelMenu/pages/shop/subpages/personages/personages.vue"),
          },
          {
            name:"PP_Shop_Animations",
            path: "/playerpanel/shop/animations",
            component: () => import("@/views/panelMenu/pages/shop/subpages/animations/animations.vue"),
          },
          {
            name:"PP_Shop_Premium",
            path: "/playerpanel/shop/premium",
            component: () => import("@/views/panelMenu/pages/shop/subpages/premium/premium.vue"),
          },
          {
            name:"PP_Shop_StartPack",
            path: "/playerpanel/shop/startPack",
            component: () => import("@/views/panelMenu/pages/shop/subpages/startPack/startPack.vue"),
          },
          {
            name:"PP_Shop_Items",
            path: "/playerpanel/shop/items",
            component: () => import("@/views/panelMenu/pages/shop/subpages/items/items.vue"),
          },
          {
            name:"PP_Shop_Details",
            path: "/playerpanel/shop/details",
            component: () => import("@/views/panelMenu/pages/shop/subpages/details/details.vue"),
          },
        ]
      },
      {
        name: "PP_Reports",
        path: "/playerpanel/reports",
        component: () => import("@/views/panelMenu/pages/report.vue")
      },
      {
        name: "PP_Forbes",
        path: "/playerpanel/forbes",
        component: () => import("@/views/panelMenu/pages/forbes.vue")
      },
      {
        name: "PP_Battlepass",
        path: "/playerpanel/battlepass",
        component: () => import("@/views/panelMenu/pages/Battlepass/Battlepass.vue")
      },
      {
        name: "PP_Faq",
        path: "/playerpanel/faq",
        component: () => import("@/views/panelMenu/pages/faq.vue")
      },
      {
        name: "PP_Settings",
        path: "/playerpanel/settings",
        component: () => import("@/views/panelMenu/pages/settings.vue")
      },
      {
        name: "PP_Caseopen",
        path: "/playerpanel/caseopen/:id",
        component: () => import("@/views/panelMenu/pages/shop/subpages/caseopen/caseopen.vue")
      },
      
    ]
}
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
