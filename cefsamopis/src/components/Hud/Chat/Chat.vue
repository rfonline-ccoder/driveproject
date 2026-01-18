<template>
  <div class="chat">
    <div class="list">
      <div class="box" v-for="(message, index) in messages" :key="index">
        <div class="defalut" v-if="message.type == 'default'">
          {{ message.name }} ({{ message.id }}): {{ message.text }}
        </div>
        <div class="admin" v-if="message.type == 'admin'">
          <span class="admin-text">[A] {{ message.name }} ({{ message.id }}):</span> {{ message.text }}
        </div>
        <div class="me" v-if="message.type == 'me'">
          {{ message.name }} ({{ message.id }}): {{ message.text }}
        </div>
        <div class="r" v-if="message.type == 'r'">
          [R] {{ message.rank }} {{ message.name }} ({{ message.id }}): {{ message.text }}
        </div>
        <div class="d" v-if="message.type == 'd'">
          [D] {{ message.rank }} {{ message.name }} ({{ message.id }}): {{ message.text }}
        </div>
        <div class="news" v-if="message.type == 'news'">
          <div class="news-top">
            [NEWS] {{ message.text }} Цена: <span class="news-top-price">{{ message.price?.toLocaleString() }}</span> $
          </div>
          <div class="news-bottom">
            <span>
              Отредактировал {{ message.name }} ({{ message.id }})
            </span>
            <div class="news-bottom-contact">
              <img class="news-bottom-contact-img" src="./assets/images/svg/message.svg" alt="">
            </div>
            <div class="news-bottom-contact">
              <img class="news-bottom-contact-img" src="./assets/images/svg/call.svg" alt="">
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="send" v-if="sendShow">
      <input class="input" type="text" placeholder="Напишите текст..." v-model="message" ref="chatInput"
        @focus="inputFocuse = true" @blur="inputFocuse = false">
      <img class="send-hint" src="./assets/images/svg/hint.svg" alt="" @mouseover="setSendHintShow(true)"
        @mouseleave="setSendHintShow(false)">
      <div class="send-fieldHint" :style="`opacity: ${sendHintShow ? 1 : 0}`">
        <img class="send-fieldHint-back" src="./assets/images/svg/fieldHint.svg" alt="">
        <div class="title">
          <img src="./assets/images/svg/hintBlack.svg" alt="">
          <span>Подсказка</span>
        </div>
        <div class="text">
          Начните вводить команду чтобы у вас появились подсказки по ним
        </div>
        <div class="template">
          <span class="template-title">Пример:</span>
          <span class="template-text">/kick [id] [reason]</span>
        </div>
      </div>
    </div>
    <div class="hints" v-if="commandHintShow">
      <div class="hint" v-for="(hint, index) in FilterCommand" :key="index">
        <span>/{{ hint.command }} </span>
        <span class="arg" v-for="(arg, index) in hint.args" :key="index"> [{{ arg }}] </span>
        <span> - {{ hint.text }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable */
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';

interface CommandItem {
  command: string;
  args: string[];
  text: string;
}

// Определение базового интерфейса для общего поля
interface BaseMessage {
  type: string; // Тип сообщения (например, 'default', 'admin', и т.д.)
  text: string; // Текст сообщения
  id: number;   // Идентификатор
  name: string; // Имя отправителя
}

// Определение интерфейсов для конкретных типов сообщений
interface DefaultMessage extends BaseMessage {
  type: 'default';
}

interface AdminMessage extends BaseMessage {
  type: 'admin';
}

interface MeMessage extends BaseMessage {
  type: 'me';
}

interface RMessage extends BaseMessage {
  type: 'r';
  rank: string; // Дополнительное поле для рангов
}

interface DMessage extends BaseMessage {
  type: 'd';
  rank: string; // Дополнительное поле для рангов
}

interface NewsMessage extends BaseMessage {
  type: 'news';
  price: number; // Дополнительное поле для цен
}

// Объединяем все типы в один
type Message = DefaultMessage | AdminMessage | MeMessage | RMessage | DMessage | NewsMessage;

export default defineComponent({
  name: 'HChat',
  props: {
  },
  components: {
  },
  data() {
    return {
      message: '',
      inputFocuse: false,
      sendShow: false,
      sendHintShow: false,
      commandHintShow: false,
      messages: [
        {
          type: 'default',
          text: 'Зачем ты это делаешь?',
          id: 524,
          name: 'Joy Flankfurton',
        },
        {
          type: 'admin',
          text: 'Вы решили свою проблему?',
          id: 524,
          name: 'Joy Flankfurton',
        },
        {
          type: 'me',
          text: 'Документы в бардачке',
          id: 524,
          name: 'Joy Flankfurton',
        },
        {
          type: 'r',
          text: 'Зачем вы задерживатее граждан которые ничего не сделали, вас че уволить свех или че!',
          rank: 'Маршал',
          id: 524,
          name: 'Joy Flankfurton',
        },
        {
          type: 'd',
          text: '[GOV] - [FIB] Зачем вы задерживатее граждан которые ничего не сделали, вас че уволить свех или че!',
          id: 524,
          name: 'Joy Flankfurton',
        },
        {
          type: 'news',
          text: 'Продам машину BIM X5',
          id: 234,
          price: 7500000,
          name: 'Mad Indusov',
        },
      ] as Message[],
      commandHint: [
        {
          command: 'ban',
          args: ['id', 'days', 'reason'],
          text: 'Игрок получает бан персонажа'
        },
        {
          command: 'hardban',
          args: ['id', 'days', 'reason'],
          text: 'Игрок получает бан аккаунта'
        },
        {
          command: 'kick',
          args: ['id', 'reason'],
          text: 'Кикнуть с сервера'
        },
        {
          command: 'veh',
          args: ['name'],
          text: 'Заспавнить машину'
        },
        {
          command: 'a',
          args: ['text'],
          text: 'Чат администрации'
        },
      ] as CommandItem[],
    }
  },
  created() {
    if (!window.mp) return

    window.mp.events.add('server::hud:chat:message', (message: Message) => {
      this.pushInChats(message);
    });

    window.mp.events.add('server::hud:chat:initCommand', (commands: CommandItem[]) => {
      this.commandHint = commands
    });

    window.mp.events.add('server::hud:chat:showInput', () => {
      this.showInput();
    });

    window.mp.events.add('server::hud:chat:hideInput', () => {
      this.hideInput();
    });
  },
  computed: {
    FilterCommand() {
      let array = this.commandHint as CommandItem[];

      array = array.filter((item: CommandItem) =>
        item.command.includes(this.message.slice(1).split(' ')[0])
      );

      return array;
    }
  },
  mounted() {
    window.addEventListener("keydown", this.keyDown);

    // setTimeout(() => {
    //   this.showInput();
    // }, 3000);
  },
  unmounted() {
    window.removeEventListener('keydown', this.keyDown);
  },
  methods: {
    setSendHintShow(state: boolean) {
      this.sendHintShow = state
    },
    sendMessage() {
      if (this.message[0] === "/") {
        let text = this.message.substr(1);

        RAGE.Command(text);
      } else {
        RAGE.Server("server.chat.sendMessage", this.message);
      }

      this.hideInput();
      this.message = '';
    },
    async keyDown(e: any) {
      if (!this.sendShow) return
      switch (e.keyCode) {
        case 13: // Enter
          if (this.message.length != 0) {
            this.sendMessage()
          } else {
            this.hideInput()
          }
          break;
      }
    },
    showInput() {
      this.sendShow = true;

      setTimeout(() => {
        const refElement = this.$refs.chatInput as HTMLInputElement;
        refElement.focus();
        this.inputFocuse = true;
      }, 50);
    },
    hideInput() {
      this.sendShow = false;

      RAGE.Server("cef::unfocus");
    },
    pushInChats(message: Message) {
      if (this.messages.length >= 50) {
        this.messages.splice(0, 1);
      }

      this.messages.push(message);

      setTimeout(() => {
        this.scrollToBottom();
      }, 50);
    },
    scrollToBottom() {
      const classSCroll = document.querySelector(
        ".list"
      );

      if (!classSCroll) return

      classSCroll.scrollTop = classSCroll.scrollHeight + 100;
    },
  },
  watch: {
    message(newMessage) {
      if (newMessage.startsWith('/')) {
        const command = newMessage.slice(1).split(' ')[0]; // Берем текст после / и до пробела
        console.log(command);
        this.commandHintShow = true;
      } else {
        this.commandHintShow = false;
      }
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Chat.module.scss';
</style>
