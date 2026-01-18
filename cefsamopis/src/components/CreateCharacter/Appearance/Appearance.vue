<template>
  <div class="appearance">
    <div class="list">
      <div class="box" v-for="(block, boxIndex) in appearance" :key="boxIndex">
        <span class="title">
          {{ block.title }}
        </span>
        <div class="range" v-if="block.type == 'range'">
          <div class="range-header">
            <span class="range-header-text">0</span>
            <span class="range-header-text">1</span>
          </div>
          <input class="range-input" v-model="block.scale" step="0.1" min="0" max="1" type="range">
        </div>
        <div class="scroll" v-if="block.type == 'scroll'">
          <div class="scroll-arrow" @click="scroll(boxIndex, 0)">
            <img src="./assets/images/svg/arrowLeft.svg" alt="">
          </div>
          <div class="scroll-title">{{ block.index }}</div>
          <div class="scroll-arrow" @click="scroll(boxIndex, 1)">
            <img src="./assets/images/svg/arrowRight.svg" alt="">
          </div>
        </div>
        <div class="colors" v-if="block.type == 'colors'" :ref="`scrollContainer${boxIndex}`">
          <div class="color" v-for="(color, index) in block.colors" @click="selectColor(boxIndex, color.id)"
            :style="`background: rgb(${color.rgb.r},${color.rgb.g},${color.rgb.b})`" :key="index"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';

interface Color {
  id: number;
  rgb: {
    r: number;
    g: number;
    b: number;
  };
}

interface Block {
  title: string;
  type: 'scroll' | 'colors' | 'range';
  index?: number;
  maxIndex?: number;
  scale?: number;
  colors?: Color[];
}

interface Appearance {
  [key: string]: Block;
}

export default defineComponent({
  name: 'CCAppearance',
  props: {
  },
  components: {
  },
  data() {
    return {
      isDragging: {} as { [key: string]: boolean },
      startX: {} as { [key: string]: number },
      scrollLeft: {} as { [key: string]: number },
      appearance: {
        Hair: {
          title: 'Волосы',
          type: 'scroll',
          index: 0,
          maxIndex: 76,
        },
        HairColor: {
          title: 'Цвет волос',
          type: 'colors',
          colors: [
            { id: 0, rgb: { r: 28, g: 31, b: 33 } },
            { id: 1, rgb: { r: 39, g: 42, b: 44 } },
            { id: 2, rgb: { r: 49, g: 46, b: 44 } },
            { id: 3, rgb: { r: 53, g: 38, b: 28 } },
            { id: 4, rgb: { r: 75, g: 50, b: 31 } },
            { id: 5, rgb: { r: 92, g: 59, b: 36 } },
            { id: 6, rgb: { r: 109, g: 76, b: 53 } },
            { id: 7, rgb: { r: 107, g: 80, b: 59 } },
            { id: 8, rgb: { r: 118, g: 92, b: 69 } },
            { id: 9, rgb: { r: 127, g: 104, b: 78 } },
            { id: 10, rgb: { r: 153, g: 129, b: 93 } },
            { id: 11, rgb: { r: 167, g: 147, b: 105 } },
            { id: 12, rgb: { r: 175, g: 156, b: 112 } },
            { id: 13, rgb: { r: 187, g: 160, b: 99 } },
            { id: 14, rgb: { r: 214, g: 185, b: 123 } },
            { id: 15, rgb: { r: 218, g: 195, b: 142 } },
            { id: 16, rgb: { r: 159, g: 127, b: 89 } },
            { id: 17, rgb: { r: 132, g: 80, b: 57 } },
            { id: 18, rgb: { r: 104, g: 43, b: 31 } },
            { id: 19, rgb: { r: 97, g: 18, b: 12 } },
            { id: 20, rgb: { r: 100, g: 15, b: 10 } },
            { id: 21, rgb: { r: 124, g: 20, b: 15 } },
            { id: 22, rgb: { r: 160, g: 46, b: 25 } },
            { id: 23, rgb: { r: 182, g: 75, b: 40 } },
            { id: 24, rgb: { r: 162, g: 80, b: 47 } },
            { id: 25, rgb: { r: 170, g: 78, b: 43 } },
            { id: 26, rgb: { r: 98, g: 98, b: 98 } },
            { id: 27, rgb: { r: 128, g: 128, b: 128 } },
            { id: 28, rgb: { r: 170, g: 170, b: 170 } },
            { id: 29, rgb: { r: 197, g: 197, b: 197 } },
            { id: 30, rgb: { r: 70, g: 57, b: 85 } },
            { id: 31, rgb: { r: 90, g: 63, b: 107 } },
            { id: 32, rgb: { r: 118, g: 60, b: 118 } },
            { id: 33, rgb: { r: 237, g: 116, b: 227 } },
            { id: 34, rgb: { r: 235, g: 75, b: 147 } },
            { id: 35, rgb: { r: 242, g: 153, b: 188 } },
            { id: 36, rgb: { r: 4, g: 149, b: 158 } },
            { id: 37, rgb: { r: 2, g: 95, b: 134 } },
            { id: 38, rgb: { r: 2, g: 57, b: 116 } },
            { id: 39, rgb: { r: 63, g: 161, b: 106 } },
            { id: 40, rgb: { r: 33, g: 124, b: 97 } },
            { id: 41, rgb: { r: 24, g: 92, b: 85 } },
            { id: 42, rgb: { r: 182, g: 192, b: 52 } },
            { id: 43, rgb: { r: 112, g: 169, b: 11 } },
            { id: 44, rgb: { r: 67, g: 157, b: 19 } },
            { id: 45, rgb: { r: 220, g: 184, b: 87 } },
            { id: 46, rgb: { r: 229, g: 177, b: 3 } },
            { id: 47, rgb: { r: 230, g: 145, b: 2 } },
            { id: 48, rgb: { r: 242, g: 136, b: 49 } },
            { id: 49, rgb: { r: 251, g: 128, b: 87 } },
            { id: 50, rgb: { r: 226, g: 139, b: 88 } },
            { id: 51, rgb: { r: 209, g: 89, b: 60 } },
            { id: 52, rgb: { r: 206, g: 49, b: 32 } },
            { id: 53, rgb: { r: 173, g: 9, b: 3 } },
            { id: 54, rgb: { r: 136, g: 3, b: 2 } },
            { id: 55, rgb: { r: 31, g: 24, b: 20 } },
            { id: 56, rgb: { r: 41, g: 31, b: 25 } },
            { id: 57, rgb: { r: 46, g: 34, b: 27 } },
            { id: 58, rgb: { r: 55, g: 41, b: 30 } },
            { id: 59, rgb: { r: 46, g: 34, b: 24 } },
            { id: 60, rgb: { r: 35, g: 27, b: 21 } },
            { id: 61, rgb: { r: 2, g: 2, b: 2 } },
            { id: 62, rgb: { r: 112, g: 108, b: 102 } },
            { id: 63, rgb: { r: 157, g: 122, b: 80 } },
          ]
        },
        jawWidth: {
          title: 'Ширина челюсти',
          type: 'range',
          scale: 0.5,
        },
        jawShape: {
          title: 'Форма челюсти',
          type: 'range',
          scale: 0.5,
        },
        chinHeight: {
          title: 'Высота подбородка',
          type: 'range',
          scale: 0.5,
        },
        noseWidth: {
          title: 'Ширина носа',
          type: 'range',
          scale: 0.5,
        },
        noseTipLength: {
          title: 'Длина кончика носа',
          type: 'range',
          scale: 0.5,
        },
        noseDepth: {
          title: 'Глубина моста носа',
          type: 'range',
          scale: 0.5,
        },
        noseHeight: {
          title: 'Высота носа',
          type: 'range',
          scale: 0.5,
        },
      } as Appearance
    }
  },
  computed: {
  },
  watch: {
  },
  async mounted() {
    this.$nextTick(() => {
      Object.keys(this.appearance).forEach((key) => {
        if (this.appearance[key].type === 'colors') {
          const scrollContainer = this.$refs['scrollContainer' + key] as any;

          // Проверка на наличие элемента
          if (scrollContainer && scrollContainer.length > 0) {
            scrollContainer[0].addEventListener('mousedown', (e: MouseEvent) => this.onMouseDown(e, key));
            scrollContainer[0].addEventListener('mouseleave', () => this.onMouseLeave(key));
            scrollContainer[0].addEventListener('mouseup', () => this.onMouseUp(key));
            scrollContainer[0].addEventListener('mousemove', (e: MouseEvent) => this.onMouseMove(e, key));
          }
        }
      });
    });

    Object.keys(this.appearance).forEach((key) => {
      if (this.appearance[key].scale !== undefined) {
        this.$watch(
          () => this.appearance[key].scale,
          (newScale) => {
            RAGE.Client("client.creator.edit", key, newScale);
          }
        );
      }
    });
  },
  methods: {
    onMouseDown(e: MouseEvent, key: string) {
      this.isDragging[key] = true;
      const ref = this.$refs['scrollContainer' + key] as any;
      if (!ref) return
      const scrollContainer = ref[0] as HTMLElement; // Явное приведение типа
      this.startX[key] = e.pageX - scrollContainer.getBoundingClientRect().left;
      this.scrollLeft[key] = scrollContainer.scrollLeft;
      scrollContainer.style.cursor = 'grabbing';
    },
    onMouseLeave(key: string) {
      this.isDragging[key] = false;
      const ref = this.$refs['scrollContainer' + key] as any;
      if (!ref) return
      const scrollContainer = ref[0] as HTMLElement; // Явное приведение типа
      scrollContainer.style.cursor = 'grab';
    },
    onMouseUp(key: string) {
      this.isDragging[key] = false;
      const ref = this.$refs['scrollContainer' + key] as any;
      if (!ref) return
      const scrollContainer = ref[0] as HTMLElement; // Явное приведение типа
      scrollContainer.style.cursor = 'grab';
    },
    onMouseMove(e: MouseEvent, key: string) {
      if (!this.isDragging[key]) return;
      e.preventDefault();
      const ref = this.$refs['scrollContainer' + key] as any;
      if (!ref) return
      const scrollContainer = ref[0] as HTMLElement; // Явное приведение типа
      const x = e.pageX - scrollContainer.getBoundingClientRect().left;
      const walk = (x - this.startX[key]) * 2; // Коэффициент скорости
      scrollContainer.scrollLeft = this.scrollLeft[key] - walk;
    },
    scroll(index: string | number, type: number) {
      const obj = this.appearance[index];

      if (!obj) return;

      const max = obj.maxIndex || 0; // Защита от неопределенного значения
      const current = obj.index || 0; // Защита от неопределенного значения

      if (type) {
        obj.index = current + 1 > max ? 0 : current + 1;
      } else {
        obj.index = current - 1 < 0 ? max : current - 1;
      }

      if (index === 'Hair') {
        RAGE.Client("client.creator.edit", "hairFemale", obj.index)
      } else {
        RAGE.Client("cef::createCharacter:appearance", { type: 'Headoverlay', key: index, value: obj.index });
      }
    },
    selectColor(index: string | number, id: number) {
      if (index === 'HairColor') {
        RAGE.Client("client.creator.edit", "hairColors", id);
      } else {
        RAGE.Client("cef::createCharacter:appearance", { type: 'Color', key: index, value: id });
      }
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Appearance.module.scss';
</style>