<template>
    <div class="car_specification-wrapper">
        <div class="header">{{ this.type }}</div>
        <div class="value">
            <div class="icon"></div>
            <div class="text">{{ this.description }}</div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PanelMenuCarsSpecification',
    props: {
        type: String,
        description: String,
    },
    components: {},
    computed: {},
    data() {
        return {};
    },
    methods: {
    },
};
</script>