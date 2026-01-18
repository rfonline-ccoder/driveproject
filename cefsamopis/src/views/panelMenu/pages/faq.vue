<script>
export default {
    name: 'PanelMenuFaq',
    data() {
        return {
            showSubrote: null,
            subPage: null,
            subText: null,
            faqData: [
                {
                    name: "Правила семейных организаций",
                    subrote: [
                        {
                            lastEdited: '08.06.2024 в 17:30',
                            route: 'cat1_cat0',
                            name: "Общие правила семейных организаций",
                            content: [
                                {
                                    content: "1. Общее положение",
                                    isHTML: false,
                                    style: { fontSize: 20, fontWeight: 500, color: "#45B2EF", marginTop: 0, marginBottom: 40 }
                                },
                                {
                                    content: "​[blue]Семейная организация[/blue] - организация (или семья) функционально созданная с помощью официальной регистрации, имеющая свой дом / офис и принимающая активное участие в жизни сервера.",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, color: "#fff", marginTop: 0, marginBottom: 35, letterSpacing: 0.8 }
                                },
                                {
                                    content: "1. На участников семей распространяются все правила, которые действуют на обычных игроков.",
                                    isHTML: false,
                                    style: { fontSize: 14, fontWeight: 500, color: "#fff", marginTop: 0, marginBottom: 0, letterSpacing: 0.8 }
                                },
                                {
                                    content: "[red]Примечание:[/red] [gray]наказание в виде устных / строгих выговоров лидерам заменяется на дни заморозки семей (устный выговор от 1 часа до 2 дней, строгий выговор от 2 дней заморозки).[/gray]",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, marginTop: 0, marginBottom: 35, letterSpacing: 0.8 }
                                },
                                {
                                    content: "2. При совершении криминальных действий на игроков семьи распространяются все основные правила проекта, присущи любому мероприятию / действию.",
                                    isHTML: false,
                                    style: { fontSize: 14, fontWeight: 500, color: "#fff", marginTop: 0, marginBottom: 0, letterSpacing: 0.8 }
                                },
                                {
                                    content: "[red]Пояснение:[/red] [gray]общие правила проекта и основных мероприятий, правила криминальных организаций, правила государственных организаций.[/gray]",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, marginTop: 0, marginBottom: 35, letterSpacing: 0.8 }
                                },
                                {
                                    content: "[white]3. Запрещено сливать склад/баланс/имущество семьи.[/white] [red]| Ban 15-30 дней / HardBan 30 дней / PermBan.[/red]",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, marginTop: 0, marginBottom: 35, letterSpacing: 0.8 }
                                },
                                {
                                    content: "4. Разрешено иметь 4 союза с другими семьями.",
                                    isHTML: false,
                                    style: { fontSize: 14, fontWeight: 500, color: "#fff", marginTop: 0, marginBottom: 0, letterSpacing: 0.8 }
                                },
                                {
                                    content: "[red]Примечание:[/red] [gray]при заключении / разрыве союзной дипломатии она должна быть отписана в discord-канале Families, иначе она считается недействительной.[/gray]",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, marginTop: 0, marginBottom: 0, letterSpacing: 0.8 }
                                },
                                {
                                    content: "[blue]Пример:[/blue] [gray]семья1 заключила союз с семья2 / семья1 разорвала союз с семья[/gray]",
                                    isHTML: true,
                                    style: { fontSize: 16, fontWeight: 500, marginTop: 0, marginBottom: 0, letterSpacing: 0.8 }
                                },
                                
                            ]
                        }
                    ]
                }
            ]
        }
    },
    computed: {
        SelectedContent() {
            let array = []

            if (this.subPage) {
                array = this.subPage.content.map(block => {
                    if (block.isHTML) {
                        block.content = this.parseShortTags(block.content);
                    }
                    return block;
                })
            }

            return array;
        }
    },
    methods: {
        showSub(item) {
            console.log(item);
            if (item.name === this.showSubrote) {
                this.showSubrote = null;
                this.subPage = null;
            } else {
                this.showSubrote = item.name;
            }
        },
        pxToRem: function (pxValue, scale = 1) {
            return `${(pxValue / 16) * scale}rem`;
        },
        parseShortTags(text) {
            return text
                .replace(/\[blue\](.*?)\[\/blue\]/g, '<span style="color: #45B2EF;">$1</span>')
                .replace(/\[blue bold\](.*?)\[\/blue bold\]/g, '<span style="color: #45B2EF; font-weight: bold;">$1</span>')
                .replace(/\[red\](.*?)\[\/red\]/g, '<span style="color: #ff3131;">$1</span>')
                .replace(/\[red bold\](.*?)\[\/red bold\]/g, '<span style="color: #ff5e5e; font-weight: bold;">$1</span>')
                .replace(/\[bold\](.*?)\[\/bold\]/g, '<span style="font-weight: bold;">$1</span>')
                .replace(/\[gray\](.*?)\[\/gray\]/g, '<span style="color: #a9a9a9;">$1</span>')
                .replace(/\[gray bold\](.*?)\[\/blue bold\]/g, '<span style="color: #a9a9a9; font-weight: bold;">$1</span>')
                .replace(/\[white\](.*?)\[\/white\]/g, '<span style="color: #fff;">$1</span>')
                .replace(/\[white bold\](.*?)\[\/blue bold\]/g, '<span style="color: #fff; font-weight: bold;">$1</span>');
        }
    },
}
</script>

<template>
    <div class="panelMenu_conteiner_content-faq">
        <div class="panelMenu_conteiner_content-faq__pages">
            <div class="panelMenu_conteiner_content-faq__pages-item" v-for="(item, index) in faqData" :key="index">
                <div class="panelMenu_conteiner_content-faq__pages-item__header"
                    :class="{ active: showSubrote && showSubrote === item.name }" @click="showSub(item)">
                    <p>{{ item.name }}</p>
                    <svg :style="{ transform: item.name === showSubrote ? 'rotate(180deg)' : null, transition: 'transform .33s, fill-opacity .33s' }"
                        width="2vh" height="1.2vh" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.99997 11.5C9.64153 11.5 9.28313 11.3679 9.00985 11.1044L0.410284 2.80691C-0.136761 2.27909 -0.136761 1.42332 0.410284 0.895707C0.957107 0.368098 1.84387 0.368098 2.39096 0.895707L9.99997 8.23778L17.609 0.895964C18.1561 0.368354 19.0427 0.368354 19.5895 0.895964C20.1368 1.42357 20.1368 2.27935 19.5895 2.80717L10.9901 11.1047C10.7167 11.3682 10.3583 11.5 9.99997 11.5Z"
                            fill="white" :fill-opacity="item.name === showSubrote ? 1 : .5" />
                    </svg>
                </div>
                <div class="panelMenu_conteiner_content-faq__pages-item__list" :class="{ active: showSubrote !== null }"
                    v-if="showSubrote && showSubrote === item.name">
                    <div class="panelMenu_conteiner_content-faq__pages-item__list-item"
                        :class="{ 'selected': subPage == sub }" v-for="(sub, index) in item.subrote"
                        @click="subText = sub.text, subPage = sub" :key="index">
                        {{ sub.name }}
                    </div>
                </div>
            </div>
        </div>
        <div class="panelMenu_conteiner_content-faq_conteiner" v-if="this.subPage">
            <div class="panelMenu_conteiner_content-faq_conteiner-header">
                <h1>{{this.subPage.name}}</h1>
                <p><b>Последние редактирование:</b> {{ this.subPage.lastEdited }}</p>
            </div>
            <div class="panelMenu_conteiner_content-faq_conteiner-content">
                <div v-for="(block, index) in this.SelectedContent" :key="index"
                    class="panelMenu_conteiner_content-faq_conteiner-content-block" :style="`font-size: ${pxToRem(block.style.fontSize)}; color: ${block.style.color}; font-weight: ${block.style.fontWeight}; margin-top: ${pxToRem(block.style.marginTop)};
margin-bottom: ${pxToRem(block.style.marginBottom)}; letter-spacing: ${pxToRem(block.style.letterSpacing)}`">
                    <div v-if="!block.isHTML">
                        {{ block.content }}
                    </div>
                    <div v-else v-html="block.content" class="panelMenu_conteiner_content-faq_conteiner-content-block"
                        :style="`font-size: ${pxToRem(block.style.fontSize)}; color: ${block.style.color}; font-weight: ${block.style.fontWeight}; margin-top: ${pxToRem(block.style.marginTop)};
margin-bottom: ${pxToRem(block.style.marginBottom)}; letter-spacing: ${pxToRem(block.style.letterSpacing)}`">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>