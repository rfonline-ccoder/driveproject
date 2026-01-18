<template>
  <div class="bind">
    <div class="box" v-for="(item, index) in getSettingsData.bind" :key="index">
      <div class="box-title">{{ item.text }}</div>
      <div class="box-key" :class="{ 'box-key-active': selected == index }" @click="changeKeyCode(index)">
        <div class="box-key-enum">{{ keyCodeEnum[item.keyCode] }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import RAGE from '@/modules/RAGE/rage';

export default defineComponent({
  name: 'SBind',
  props: {
  },
  components: {
  },
  data() {
    return {
      activeChange: false,
      selected: -1,
      availableKeysToBind: [
        8, // Backspace
        9, // Tab
        20, // CapsLock
        33, // Page Up
        34, // Page down
        35, // End
        36, // Home
        37, // Стрелка влево
        38, // Стрелка вверх
        39, // Стрелка вправо
        40, // Стрелка вниз
        48, // 0
        49, // 1
        50, // 2
        51, // 3
        52, // 4
        53, // 5
        54, // 6
        55, // 7
        56, // 8
        57, // 9
        66, // B
        67, // C
        69, // E
        71, // G
        72, // H
        73, // I
        74, // J
        75, // K
        76, // L
        77, // M
        78, // N
        79, // O
        81, // Q
        82, // R
        84, // T
        85, // U
        86, // V
        88, // X
        89, // Y
        90, // Z
        113, // F2
        114, // F3
        115, // F4
        116, // F5
        117, // F6
        118, // F7
        119, // F8
        120, // F9
        121, // F10
        123, // F12
        144, // NumLock
        186, // ;
        187, // =
        188, // ,
        189, // -
        190, // .
        191, // /
        192, // `
        219, // [
        221, // ]
      ],
      keyCodeEnum: {
        8: "Back",
        9: "Tab",
        20: "Caps",
        33: "Page Up",
        34: "Page down",
        35: "End",
        36: "Home",
        37: "Стрелка влево",
        38: "Стрелка вверх",
        39: "Стрелка вправо",
        40: "Стрелка вниз",
        48: "0",
        49: "1",
        50: "2",
        51: "3",
        52: "4",
        53: "5",
        54: "6",
        55: "7",
        56: "8",
        57: "9",
        66: "B",
        67: "C",
        69: "E",
        71: "G",
        72: "H",
        73: "I",
        74: "J",
        75: "K",
        76: "L",
        77: "M",
        78: "N",
        79: "O",
        81: "Q",
        82: "R",
        84: "T",
        85: "U",
        86: "V",
        88: "X",
        89: "Y",
        90: "Z",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        123: "F12",
        144: "NumLock",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        221: "]",
      }
    }
  },
  computed: {
    getSettingsData() {
      return store.getters.getSettingsData
    },
  },
  mounted() {
    window.addEventListener("keydown", this.keyDown);
  },
  unmounted() {
    window.removeEventListener('keydown', this.keyDown);
  },
  methods: {
    async keyDown(e) {
      // e.preventDefault();
      if (this.activeChange) {
        if (this.availableKeysToBind.includes(e.keyCode)) {
          if (this.getSettingsData.bind.find(item => item.keyCode == e.keyCode) == null || undefined) {
            console.log('Отправить на back', this.getSettingsData.bind[this.selected].uuid, e.keyCode);
            this.activeChange = false;
            this.selected = -1;
            RAGE.Server("cef::playerPanel:settings:bind:key", this.getSettingsData.bind[this.selected].uuid, e.keyCode);
          } else {
            console.log('Клавиша уже занята', this.getSettingsData.bind.find(item => item.keyCode == e.keyCode));
            this.selected = -1;
            this.activeChange = false;
          }
        } else {
          console.log('Не входит в список клавиш', this.availableKeysToBind.includes(e.keyCode));
          this.selected = -1;
          this.activeChange = false;
        }
      }
    },
    changeKeyCode(index: number) {
      this.selected = index;
      this.activeChange = true;
    },
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Bind.module.scss';
</style>
