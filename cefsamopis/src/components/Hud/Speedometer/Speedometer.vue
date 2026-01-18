<template>
  <div v-if="VehicleData">
    <div class="nhud_speedometer" v-if="VehicleData.speedType === 0">
      <div class="nhud_speedometer_main">
        <div class="nhud_speedometer_data centrized">
          <div class="nhud_speedometer_data_kmh">км/ч</div>
          <div class="nhud_speedometer_data_speed"><b>{{ VehicleData.speed < 100 ? VehicleData.speed < 10 ? '00' : '0'
            : '' }}</b>{{ VehicleData.speed }}</div>
          <div class="nhud_speedometer_data_help">
            <svg width="1.5vh" height="1.5vh" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.5">
                <path
                  d="M8.28358 1.66669C5.29851 1.66669 5.29851 12.5 8.28358 12.5C11.2687 12.5 15 10.4688 15 7.08335C15 3.69794 11.2687 1.66669 8.28358 1.66669ZM8.35821 10.9954C8.0597 10.6945 7.53731 9.3403 7.53731 7.08335C7.53731 4.82641 8.0597 3.47224 8.35821 3.17132C10.5224 3.24655 13.5075 4.60071 13.5075 7.08335C13.5075 9.56599 10.4478 10.9202 8.35821 10.9954ZM4.55224 5.95488C4.55224 6.33104 4.47761 6.7072 4.47761 7.08335V7.53474L0.373134 8.58798L0 7.15859L4.55224 5.95488ZM0.0746269 3.32178L5.59701 1.89238C5.44776 2.11808 5.29851 2.419 5.22388 2.79516C5.14925 3.02085 5.07463 3.32178 5 3.62271L0.447761 4.75118L0.0746269 3.32178ZM4.70149 9.71646C4.77612 10.2431 4.92537 10.7697 5.07463 11.1459L0.373134 12.3496L0 10.9202L4.70149 9.71646Z"
                  fill="white" />
                <path
                  d="M8.35821 10.9954C8.0597 10.6945 7.53731 9.3403 7.53731 7.08335C7.53731 4.82641 8.0597 3.47224 8.35821 3.17132C10.5224 3.24655 13.5075 4.60071 13.5075 7.08335C13.5075 9.56599 10.4478 10.9202 8.35821 10.9954Z"
                  fill="white" />
              </g>
            </svg>
            <svg width="2.4vh" height="2.4vh" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 15.5V11.5V7.5H14H16L18 9.5V18.5H10L8 15.5H6Z" fill="white" />
              <path
                d="M6 7.5V15.5M6 7.5H16M6 7.5V11.5M6 7.5H14M6 15.5H8L10 18.5H18V9.5L16 7.5M6 15.5V11.5M16 7.5H14M14 7.5V4.5M11 4.5H17M6 11.5H3M3 8.5V14.5M21 10.5V18.5"
                stroke="white" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg width="1.5vh" height="1.5vh" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g opacity="0.5" clip-path="url(#clip0_0_251)">
                <path
                  d="M14.8584 2.03641L12.9635 0.141487C12.7747 -0.0472436 12.4687 -0.0472436 12.28 0.141487L10.7452 1.67629C10.5493 1.49562 10.2966 1.39651 10.0287 1.39651C9.74616 1.39651 9.48053 1.50652 9.28078 1.70632L6.35522 4.63188C6.15548 4.83165 6.04541 5.09729 6.04541 5.37983C6.04541 5.66237 6.15542 5.928 6.35522 6.12778L8.87212 8.64464C9.07192 8.84442 9.33753 8.95448 9.62004 8.95448C9.90258 8.95448 10.1682 8.84447 10.368 8.64464L13.2935 5.71908C13.4933 5.51931 13.6034 5.25367 13.6034 4.97114C13.6034 4.70316 13.5042 4.4505 13.3235 4.25468L14.8583 2.71988C15.0471 2.53117 15.0471 2.22517 14.8584 2.03641ZM11.9572 5.1473L10.2132 6.89122C10.0834 7.0211 9.87278 7.0211 9.74288 6.89122L8.10864 5.25699C7.97877 5.12711 7.97877 4.91653 8.10864 4.78662L9.85257 3.0427C9.98244 2.91282 10.193 2.91282 10.3229 3.0427L11.9572 4.67694C12.087 4.80684 12.087 5.01742 11.9572 5.1473Z"
                  fill="white" />
                <path
                  d="M7.73934 8.83157L6.16838 7.26064C6.03368 7.12594 5.85459 7.05176 5.6641 7.05176C5.47358 7.05176 5.29446 7.12597 5.15978 7.26064L4.14942 8.27101L3.98922 8.11081C3.84063 7.96219 3.64299 7.88033 3.43276 7.88033C3.22261 7.88033 3.02495 7.96219 2.87629 8.11081L1.51478 9.47232C1.20798 9.77912 1.20798 10.2784 1.51478 10.5852L1.67553 10.746L0.141548 12.28C-0.0471826 12.4688 -0.0471826 12.7748 0.141548 12.9635L2.0365 14.8585C2.22526 15.0473 2.53124 15.0473 2.72 14.8585L4.25404 13.3244L4.41482 13.4852C4.56344 13.6338 4.76105 13.7157 4.9712 13.7157C4.97123 13.7157 4.97123 13.7157 4.97126 13.7157C5.1814 13.7157 5.37904 13.6338 5.52769 13.4852L6.8892 12.1237C7.196 11.8168 7.196 11.3176 6.8892 11.0108L6.72901 10.8506L7.73937 9.84023C8.01743 9.56215 8.01743 9.10969 7.73934 8.83157ZM5.61713 11.5487L5.09023 12.0756C4.96036 12.2055 4.74977 12.2055 4.61987 12.0756L2.92437 10.3801C2.7945 10.2502 2.7945 10.0397 2.92437 9.90976L3.45127 9.38285C3.58115 9.25298 3.79173 9.25298 3.92164 9.38285L5.61713 11.0784C5.74704 11.2083 5.74704 11.4188 5.61713 11.5487ZM6.91402 9.48686L6.47128 9.92959C6.42962 9.97125 6.36209 9.97125 6.32038 9.92959L5.07034 8.67955C5.02868 8.63789 5.02868 8.57036 5.07034 8.52864L5.51307 8.08591C5.55473 8.04425 5.62226 8.04425 5.66398 8.08591L6.91402 9.33595C6.95568 9.37767 6.95568 9.44519 6.91402 9.48686Z"
                  fill="white" />
              </g>
              <defs>
                <clipPath id="clip0_0_251">
                  <rect width="15" height="15" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>
        <div class="progress-ring-wrapper">
          <div class="progress-ring-container">
            <svg viewBox="0 0 230 230" class="progress-ring">
              <defs>
                <linearGradient id="speedometer_gradient" y1="-2" y2="0" gradientTransform="rotate(-110)">
                  <stop stop-color="rgba(217, 217, 217, 0.20)" offset="0" />
                  <stop stop-color="rgba(217, 217, 217, 0.00)" offset="1" />
                </linearGradient>
              </defs>
              <g transform="translate(-5, -5)">
                <circle style="stroke-dashoffset: 659.734; stroke-dasharray: 1120.734" stroke-width="14.9952" cx="120"
                  cy="120" fill="transparent" r="105" class="progress-ring__circle-background"></circle>
                <circle id="speed-num" stroke-width="14.9952" cx="120" cy="120" r="105" fill="transparent"
                  class="progress-ring__circle" :class="{ animated: GetSpeed() == 1120.734 }"
                  :style="{ strokeDashoffset: 659.734, strokeDasharray: GetSpeed() }"></circle>
              </g>
            </svg>
          </div>
        </div>
        <div class="progress-ring-wrapper rpm centrized">
          <div class="progress-ring-container">
            <svg viewBox="0 0 230 230" class="progress-ring">
              <defs>
                <linearGradient id="speedometer_gradient2" y1="-2" y2="0" gradientTransform="rotate(-110)">
                  <stop stop-color="rgba(217, 217, 217, 0.10)" offset="0" />
                  <stop stop-color="rgba(217, 217, 217, 0.00)" offset="1" />
                </linearGradient>
              </defs>
              <g transform="translate(-5, -5)">
                <circle style="stroke-dashoffset: 659.734; stroke-dasharray: 1120.734" stroke-width="8" cx="120"
                  cy="120" fill="transparent" r="105" class="progress-ring__circle-background"></circle>
                <circle id="speed-num" stroke-width="8" cx="120" cy="120" r="105" fill="transparent"
                  class="progress-ring__circle" :style="{ strokeDashoffset: 659.734, strokeDasharray: GetTurns() }">
                </circle>
              </g>
            </svg>
          </div>
        </div>
        <div class="progress-ring-wrapper fuel">
          <div class="nhud_speedometer_fuel_icon">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10.0995 10.8225H9.38845V9.78303H9.57595C9.83044 9.78263 10.0744 9.68136 10.2543 9.50141C10.4343 9.32146 10.5356 9.07751 10.536 8.82303V6.67203H10.6935C10.7332 6.67203 10.7714 6.65622 10.7995 6.62809C10.8276 6.59996 10.8435 6.56181 10.8435 6.52203V5.66853L11.241 6.00003C11.2566 6.01277 11.2762 6.01967 11.2965 6.01953C11.3091 6.01959 11.3216 6.01679 11.3331 6.01134C11.3445 6.00588 11.3545 5.99791 11.3625 5.98803C11.3697 5.97931 11.3752 5.96922 11.3786 5.95836C11.3819 5.94749 11.3831 5.93607 11.382 5.92476C11.3808 5.91344 11.3775 5.90247 11.3721 5.89247C11.3667 5.88247 11.3593 5.87365 11.3505 5.86653L10.851 5.44503V4.86603L12.174 4.08303C12.2336 4.04802 12.2769 3.99074 12.2944 3.92379C12.3118 3.85684 12.302 3.7857 12.267 3.72603C12.2319 3.66635 12.1747 3.62303 12.1077 3.60559C12.0408 3.58815 11.9696 3.59802 11.91 3.63303L10.5195 4.45803H10.05C10.0045 4.45802 9.96081 4.47599 9.9285 4.50802C9.8962 4.54005 9.87785 4.58354 9.87745 4.62903V6.51453C9.87928 6.55372 9.89567 6.59082 9.92341 6.61857C9.95116 6.64631 9.98826 6.6627 10.0275 6.66453V8.82303C10.0275 8.94237 9.98004 9.05683 9.89565 9.14122C9.81126 9.22562 9.6968 9.27303 9.57745 9.27303H9.38845V3.39153C9.38845 3.27496 9.34215 3.16318 9.25973 3.08075C9.1773 2.99833 9.06551 2.95203 8.94895 2.95203H3.84895C3.73225 2.95203 3.62031 2.99828 3.53765 3.08066C3.45499 3.16304 3.40835 3.27483 3.40795 3.39153V10.8225H2.69995V12.048H10.0995V10.8225ZM8.19745 6.41403H4.59745V4.39203H8.19745V6.41403Z"
                fill="white" />
            </svg>
          </div>
          <div class="progress-ring-container">
            <svg viewBox="0 0 230 230" class="progress-ring">
              <g transform="translate(-5, -5)">
                <circle style="stroke-dashoffset: 659.734; stroke-dasharray: 800.734" stroke-linecap="round"
                  stroke-width="5" cx="120" cy="120" fill="transparent" r="105"
                  class="progress-ring__circle-background"></circle>
                <circle id="speed-num" stroke-width="5" stroke-linecap="round" cx="120" cy="120" r="105"
                  fill="transparent" stroke="rgba(var(--main-server-color))"
                  :style="{ strokeDashoffset: 659.734, strokeDasharray: GetFuel() }"></circle>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div class="nhud_speedometer_extra">
        <div v-for="(i, index) in 6 - VehicleData.mileage.toString().length" :key="index">{{ '0' }}</div>
        <div class="nhud_speedometer_extra_active" v-for="(i, index) in VehicleData.mileage.toString().length"
          :key="index">{{
            VehicleData.mileage.toString()[i - 1] }}</div>
        <p>КМ</p>
      </div>
    </div>

    <div v-if="VehicleData.speedType === 1" class="hud_speedometer">
      <div class="hud_speedometer_block">
        <h1>{{ VehicleData.speed }} <span>{{ VehicleData.gear }}</span></h1>
        <nav>
          <div v-for="(i, index) in 5 - VehicleData.mileage.toString().length" :key="index">{{ '0' }}</div>
          <div class="hud_speedometer_nav_active" v-for="(i, index) in VehicleData.mileage.toString().length"
            :key="index">{{
              VehicleData.mileage.toString()[i - 1] }}</div>
        </nav>

        <div class="hud_speedometer_extra">
          <div class="hud_speedometer_extra_icon" :class="{ active: VehicleData.locked == true }">
            <span v-html="$svg('carkey-icon')"></span>
          </div>
          <div class="hud_speedometer_extra_icon" :class="{ active: VehicleData.engine == true }">
            <span v-html="$svg('engine-icon')"></span>
          </div>
          <div class="hud_speedometer_extra_icon belt active">
            <span v-html="$svg('belt-icon')"></span>
          </div>
          <div class="hud_speedometer_extra_fuel">
            <p>{{ VehicleData.petrol }}</p>
            <span v-html="$svg('fuel-icon')"></span>
          </div>
        </div>
      </div>
      <div class="hud_speedometer_background"></div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import store from "@/store/index"
import { Vehicle_Type } from '@/typings/typings';

export default defineComponent({
  name: 'HSpeedometer',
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

    window.mp.events.add('server::hud:setVehicleData', (vehicleData: Vehicle_Type) => {
      store.commit('setVehicleData', vehicleData);
    });

    window.mp.events.add('server::hud:setVehicleSpeed', (speed: number) => {
      store.commit('setVehicleData', speed);
    });
    window.mp.events.add('server::hud:setVehicleSpeedType', (speedType: number) => {
      store.commit('setVehicleSpeedType', speedType);
    });
    window.mp.events.add('server::hud:setVehiclePetrol', (petrol: number) => {
      store.commit('setVehiclePetrol', petrol);
    });
    window.mp.events.add('server::hud:setVehicleMaxPetrol', (maxPetrol: number) => {
      store.commit('setVehicleMaxPetrol', maxPetrol);
    });
    window.mp.events.add('server::hud:setVehicleGear', (gear: number) => {
      store.commit('setVehicleGear', gear);
    });
    window.mp.events.add('server::hud:setVehicleMileage', (mileage: number) => {
      store.commit('setVehicleMileage', mileage);
    });
    window.mp.events.add('server::hud:setVehicleTurns', (turns: number) => {
      store.commit('setVehicleTurns', turns);
    });
    window.mp.events.add('server::hud:setVehicleLocked', (locked: boolean) => {
      store.commit('setVehicleLocked', locked);
    });
    window.mp.events.add('server::hud:setVehicleEngine', (engine: boolean) => {
      store.commit('setVehicleEngine', engine);
    });
  },
  computed: {
    VehicleData() {
      return store.getters.vehicleData
    },
  },
  methods: {
    GetSpeed() {
      let num = 659.734 + (this.VehicleData.speed * 100 / 300) * 4.74;
      return num > 1120.734 ? 1120.734 : num;
    },
    GetFuel() {
      let num = 659.734 + (this.VehicleData.petrol * 100 / this.VehicleData.maxPetrol) * 4.74;
      return num > 800.734 ? 800.734 : num;
    },
    GetTurns() {
      let num = 659.734 + (this.VehicleData.turns * 100 / 7000) * 4.74;
      return num > 1120.734 ? 1120.734 : num;
    },

    ConvertToTime(_minutes: number) {
      const hours = Math.floor(_minutes / 60);
      const minutes = _minutes % 60;

      let _hours = hours == 1 ? "час" : hours < 5 ? "часа" : "часов";
      return `${hours} ${_hours} ${this.NumberZeroConvert(minutes)} мин`;
    },
    NumberZeroConvert(num: number) {
      return num.toString().padStart(2, '0');
    },
    formatCurrency(value: string) {
      if (!value) return '0';
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Speedometer.module.scss';
</style>
