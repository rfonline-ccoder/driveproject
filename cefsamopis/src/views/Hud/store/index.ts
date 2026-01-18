import { Weapon_Type, Quest_Type, Interect_Type, Lvl_Type, Capture_Type, Punishment_Type, Vehicle_Type } from "@/typings/typings";

export interface State {
  x2: boolean;
  static: number;
  dinamic: number;
  online: number;
  weapon: Weapon_Type | null;
  quest: Quest_Type | null;
  interect: Interect_Type | null;
  lvl: Lvl_Type | null;
  capture: Capture_Type | null;
  punishment: Punishment_Type | null;
  vehicleData: Vehicle_Type | null;
}

export default {
  state: {
    x2: true,
    static: 444,
    dinamic: 111,
    online: 2222,
    weapon: {
      current: 35,
      max: 190,
    },
    quest: {
      title: 'Первые шаги',
      text: 'Поговорите с Кайлом и узнайте что-то новое про этот штат',
      reward: 200,
    },
    interect: {
      title: 'Delvin Hung',
      description: 'Квестовый персонаж и ваш путеводитель'
    },
    lvl: {
      current: 15,
      exp: {
        current: 3500,
        need: 4000,
      }
    },
    capture: {
      attack: {
        name: 'BALLAS GANG',
        score: 21,
      },
      defense: {
        name: 'THE FAMILY',
        score: 25,
      },
      time: 500,
    },
    punishment: null,
    vehicleData: {
      speedType: 0,

      speed: 140,
      petrol: 10,
      maxPetrol: 120,
      gear: 5,
      mileage: 0,
      turns: 4000,

      locked: false,
      engine: false,
    }
  } as State,
  getters: {
    x2: (s: State) => s.x2,
    static: (s: State) => s.static,
    dinamic: (s: State) => s.dinamic,
    online: (s: State) => s.online,
    weapon: (s: State) => s.weapon,
    quest: (s: State) => s.quest,
    interect: (s: State) => s.interect,
    lvl: (s: State) => s.lvl,
    capture: (s: State) => s.capture,
    punishment: (s: State) => s.punishment,
    vehicleData: (s: State) => s.vehicleData,
  },
  mutations: {
    // Vehicle
    setVehicleData(state: State, vehicleData: Vehicle_Type) {
      state.vehicleData = vehicleData;
    },
    setVehicleSpeed(state: State, speed: number) {
      if (!state.vehicleData) return;

      state.vehicleData.speed = speed;
    },
    setVehicleSpeedType(state: State, speedType: number) {
      if (!state.vehicleData) return;

      state.vehicleData.speedType = speedType;
    },
    setVehiclePetrol(state: State, petrol: number) {
      if (!state.vehicleData) return;

      state.vehicleData.petrol = petrol;
    },
    setVehicleMaxPetrol(state: State, maxPetrol: number) {
      if (!state.vehicleData) return;

      state.vehicleData.maxPetrol = maxPetrol;
    },
    setVehicleGear(state: State, gear: number) {
      if (!state.vehicleData) return;

      state.vehicleData.gear = gear;
    },
    setVehicleMileage(state: State, mileage: number) {
      if (!state.vehicleData) return;

      state.vehicleData.mileage = mileage;
    },
    setVehicleTurns(state: State, turns: number) {
      if (!state.vehicleData) return;

      state.vehicleData.turns = turns;
    },
    setVehicleLocked(state: State, locked: boolean) {
      if (!state.vehicleData) return;

      state.vehicleData.locked = locked;
    },
    setVehicleEngine(state: State, engine: boolean) {
      if (!state.vehicleData) return;

      state.vehicleData.engine = engine;
    },


    setPunishment(state: State, punishment: Punishment_Type) {
      state.punishment = punishment;
    },
    setX2(state: State, x2: boolean) {
      state.x2 = x2;
    },
    setStatic(state: State, staticValue: number) {
      state.static = staticValue;
    },
    setDinamic(state: State, dinamic: number) {
      state.dinamic = dinamic;
    },
    setOnline(state: State, online: number) {
      state.online = online;
    },
    setWeapon(state: State, weapon: Weapon_Type) {
      state.weapon = weapon;
    },
    setQuest(state: State, quest: Quest_Type) {
      state.quest = quest;
    },
    setInterect(state: State, interect: Interect_Type) {
      state.interect = interect;
    },
    setLvl(state: State, lvl: Lvl_Type) {
      state.lvl = lvl;
    },
    setCapture(state: State, capture: Capture_Type) {
      state.capture = capture;
    },
  },
  actions: {},
};
