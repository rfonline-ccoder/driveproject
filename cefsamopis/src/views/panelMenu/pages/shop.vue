<script>
export default {
    data() {
        return {
            currentPage: 'cases',
            pagesList: [
                {
                    route: 'cases',
                    name: 'Кейсы'
                },
                {
                    route: 'clothes',
                    name: 'Одежда'
                },
                {
                    route: 'currency',
                    name: 'Валюта'
                },
                {
                    route: 'vehicle',
                    name: 'Транспорт'
                },
                {
                    route: 'personages',
                    name: 'Персонаж'
                },
                {
                    route: 'animations',
                    name: 'Анимации'
                },
                {
                    route: 'premium',
                    name: 'Премиум'
                },
                {
                    route: 'detail',
                    name: 'Детализация'
                },
                {
                    route: 'items',
                    name: 'Предметы'
                },
            ]
        }
    },
    props: {
    },
    methods: {
    }
}
</script>

<template>
    <div class="panelMenu_conteiner_content-shop">
        <div class="panelMenu_conteiner_content-shop_header">
            <div class="panelMenu_conteiner_content-shop_header-pages">
                <div class="panelMenu_conteiner_content-shop_header-pages__item"
                    :class="{ active: item.route == currentPage }" v-for="(item, index) in pagesList"
                    @click="currentPage = item.route">
                    {{ item.name }}
                </div>
            </div>
        </div>
    </div>
</template>