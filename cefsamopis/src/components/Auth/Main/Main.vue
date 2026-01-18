<template>
  <div class="main">
    <div class="header">
      <span class="title">{{ currentText.title }}</span>
      <div class="description">{{ currentText.description }}</div>
      <div class="circles">
        <div class="circle" v-for="(item, index) in circles" :key="index" :style="`background: #${item}`"></div>
      </div>
    </div>
    <div class="fields">
      <transition-group name="fade">
        <div class="field" v-for="(item, index) in Fields" :key="index">
          <input v-if="item" class="input" :type="item.type" v-model="item.value" :placeholder="item.placeHolder">
        </div>
      </transition-group>
    </div>
    <transition-group name="fade">
      <div v-if="page == 1" class="help">
        Нажимая кнопку "Зарегистрироваться" вы автоматически соглашаетесь с <a href="#">правилами сервера</a>
      </div>
    </transition-group>
    <button class="button" @click="actionAuth()">
      {{ currentText.button }}
    </button>
  </div>
</template>

<script lang="ts">
import { validateLogin, validateLoginMail, validatePassword } from '@/modules/validate';
import { defineComponent } from 'vue';
import RAGE from '@/modules/RAGE/rage';

interface Field {
  placeHolder: string;
  type: string;
  value: string;
}
interface Fields {
  login: Field;
  password: Field;
  rePassword?: Field;
}

interface TextPage {
  title: string;
  description: string;
  button: string;
}

export default defineComponent({
  name: 'AMain',
  props: {
    page: {
      type: Number,
      required: true,
    },
  },
  components: {
  },
  data() {
    return {
      circles: ['44B0EC', '42ABE6', '3FA3DB', '3A97CB', '3587B8', '2E75A1', '265E84', '1B4662', '10283D'],
      fieldsRegister: {
        login: {
          placeHolder: 'Введите логин',
          type: "text",
          value: '',
        },
        password: {
          placeHolder: 'Введите пароль',
          type: "password",
          value: '',
        },
        rePassword: {
          placeHolder: 'Повторите пароль',
          type: "password",
          value: '',
        },
      },
      fieldsLogin: {
        login: {
          placeHolder: 'Введите логин',
          type: "text",
          value: '',
        },
        password: {
          placeHolder: 'Введите пароль',
          type: "password",
          value: '',
        },
      },
      textToPage: {
        0: {
          title: 'Авторизация',
          description: 'С возвращением на Project: Elision!',
          button: 'Войти',
        },
        1: {
          title: 'Регистрация',
          description: 'Совсем скоро вы сможете начать свой путь на Project: Elision',
          button: 'Зарегистрироваться',
        },
      } as const
    }
  },
  computed: {
    Fields() {
      let obj = {} as Fields;

      if (this.page == 1) {
        obj = this.fieldsRegister;
      } else {
        obj = this.fieldsLogin;
      }

      return obj;
    },
    currentText(): TextPage { // Указываем тип возвращаемого значения
      return this.textToPage[this.page as keyof typeof this.textToPage];
    },
  },
  methods: {
    actionAuth() {
      if (this.page == 0) {
        this.auth();
      } else {
        this.register();
      }
    },
    register() {
      let hasError = false;

      if (!validateLogin(this.Fields.login.value)) {
        hasError = true;
      }

      if (!validatePassword(this.Fields.password.value)) {
        hasError = true;
      }

      if (this.Fields.rePassword) {
        if (this.Fields.password.value !== this.Fields.rePassword.value) {
          hasError = true;
        }
      }

      if (!hasError) {
        console.log('Форма успешно отправлена');

        if (this.Fields.rePassword) {
          RAGE.Server('server.authorization.register', this.Fields.login.value, this.Fields.password.value, this.Fields.rePassword.value);
        }
      }
    },
    auth() {
      let hasError = false;

      if (!validateLoginMail(this.Fields.login.value)) {
        hasError = true;
      }

      if (!validatePassword(this.Fields.password.value)) {
        hasError = true;
      }

      if (!hasError) {
        console.log('Форма успешно отправлена');

        RAGE.Server('server.authorization.login', this.Fields.login.value, this.Fields.password.value);
      }
    }
  }
});
</script>

<style lang="scss" scoped>
@import './assets/style/Main.module.scss';
</style>
