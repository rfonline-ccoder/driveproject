<template>
  <div class="mapInfo">
    <div class="stats">
      <div class="default" v-if="greenZone">
        <img class="greenZone-img" src="./assets/images/svg/greenZone.svg" alt="">
        <div class="default-text">
          <div class="default-text-title">
            <span class="default-text-title-add">Зеленая</span> зона
          </div>
          <span class="default-text-description">Вы вошли в зону</span>
        </div>
      </div>
      <div class="default">
        <img class="weather-img" src="./assets/images/svg/weather.svg" alt="">
        <div class="default-text">
          <span class="default-text-title">Погода</span>
          <span class="default-text-temperature">{{ weather }}</span>
        </div>
      </div>
      <div class="default">
        <img class="dollar-img" src="./assets/images/svg/dollar.svg" alt="">
        <div class="default-text">
          <span class="default-text-title">{{ cash.toLocaleString() }} $</span>
        </div>
      </div>
      <div class="default">
        <img class="calendar-img" src="./assets/images/svg/calendar.svg" alt="">
        <div class="default-text">
          <div class="default-text-title">
            {{ date.time }}
          </div>
          <span class="default-text-description">{{ date.date }}</span>
        </div>
      </div>
      <div class="default">
        <div class="header-adress">C7</div>
        <div class="default-text">
          <div class="default-text-title">
            {{ navigator.district }}
          </div>
          <span class="default-text-description">{{ navigator.street }}</span>
        </div>
      </div>
    </div>
    <div class="voice" :class="{ 'active': voice }">
      <img class="voice-img" src="./assets/images/svg/microphone.svg" alt="">
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
// import store from "@/store/index"

export default defineComponent({
  name: 'HMapInfo',
  props: {
  },
  components: {
  },
  data() {
    return {
      voice: true,
      greenZone: true,
      weather: '- 23',
      cash: 1300000,
      date: {
        time: '23:45',
        date: '07/07/24'
      },
      navigator: {
        district: 'Ocean Drive',
        street: 'Vine Wood Hiils',
      }
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:setVoice', (voice: boolean) => {
      this.voice = voice;
    });

    window.mp.events.add('server::hud:setGreenZone', (greenZone: boolean) => {
      this.greenZone = greenZone;
    });

    window.mp.events.add('server::hud:setWeather', (weather: string) => {
      this.weather = weather;
    });

    window.mp.events.add('server::hud:setCash', (cash: number) => {
      this.cash = cash;
    });

    window.mp.events.add('server::hud:setTime', (time: string) => {
      this.date.time = time;
    });
    
    window.mp.events.add('server::hud:setDate', (date: string) => {
      this.date.date = date;
    });

    window.mp.events.add('server::hud:setDistrict', (district: string) => {
      this.navigator.district = district;
    });

    window.mp.events.add('server::hud:setStreet', (street: string) => {
      this.navigator.street = street;
    });
  },
  computed: {
  },
  methods: {
  },
  watch: {
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/MapInfo.module.scss';
</style>
