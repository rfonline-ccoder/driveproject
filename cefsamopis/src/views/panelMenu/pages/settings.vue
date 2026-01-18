<script>
import Aim from './Settings/aim/Aim.vue';
import Game from './Settings/game/Game.vue';
import Bind from './Settings/bind/Bind.vue';

export default {
    name: 'PanelMenuSettings',
    components: {
        Aim,
        Game,
        Bind
    },
    data() {
        return {
            selectedCategory: 0,
            list: [
                {
                    id: 0,
                    component: 'Aim',
                    title: 'Прицел',
                },
                {
                    id: 1,
                    component: 'Game',
                    title: 'Игра',
                },
                {
                    id: 2,
                    component: 'Bind',
                    title: 'Клавиши',
                },
            ]
        }
    },
    computed: {
        getSelectedCategory() {
            let object = null;

            if (this.selectedCategory != null) {
                object = this.list.find((item) => item.id == this.selectedCategory)
            }

            return object
        }
    },
    methods: {
        selectCategory(id) {
            this.selectedCategory = this.selectedCategory === id ? null : id;
        },
        getComponent(type) {
            switch (type) {
                case 'Aim':
                    return Aim
                case 'Game':
                    return Game
                case 'Bind':
                    return Bind
            }
        }
    },
}
</script>

<template>
    <div class="panelMenu_conteiner_content-settings">
        <div class="panelMenu_conteiner_content-settings__pages">
            <div class="panelMenu_conteiner_content-settings__pages-item" v-for="(item, index) in list" :key="index"
                @click="selectCategory(item.id)">
                <img class="panelMenu_conteiner_content-settings__pages-item-img" src="../assets/settings/category.svg"
                    alt="">
                <span class="panelMenu_conteiner_content-settings__pages-item-title">{{ item.title }}</span>
            </div>
        </div>
        <div class="panelMenu_conteiner_content-settings__content" v-if="getSelectedCategory">
            <span class="panelMenu_conteiner_content-settings__content-text">Подкатегория</span>
            <component :is="getComponent(getSelectedCategory.component)" />
        </div>
    </div>
</template>