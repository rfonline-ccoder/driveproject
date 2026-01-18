/* eslint-disable */
// vue-shims.d.ts
import { ComponentCustomProperties } from 'vue';
import { Store } from 'vuex'; // Импортируйте Vuex, если используете его
import { Router } from 'vue-router'; // Импортируйте тип Router

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $svg: (type: any) => any; // Здесь вы можете указать точный тип, если знаете его
    $router: Router; // Теперь TypeScript знает, что $router - это объект Router
  }
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}