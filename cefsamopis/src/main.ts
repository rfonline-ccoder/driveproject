import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import SVG from "./modules/Application/SVG";
import "./modules/Library/howler";
import "./modules/mp-events"; // Инициализация window.mp и проксирование событий

// Создание Vue приложения
const Application = createApp(App);

// Использование плагинов
Application.use(store);
Application.use(router);

// Глобальные функции
Application.config.globalProperties.$svg = function (type: any) {
    return SVG[type];
};
window.router = router


Application.config.globalProperties.$formatNumber = function (value) {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

const originalError = console.error;
console.error = (...args: any[]) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('ResizeObserver loop completed with undelivered notifications')) {
    return; // Игнорируем это сообщение
  }
  originalError.apply(console, args); // Вызываем оригинальный метод для остальных ошибок
};

window.store = store

// Монтирование приложения
Application.mount('#app');
