<script>


export default {
    name: 'PanelMenuFooter',
    props: {
        keyData: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        }
    },

    methods: {
        onClose() {
            this.$emit('close:action');
        }
    }
}
</script>

<template>
    <div class="panelMenu_conteiner_footer-close" @click="onClose()">
        <a>{{ keyData }}</a>
        <p>{{ description }}</p>
    </div>
</template>