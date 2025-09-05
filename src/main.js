import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import './style.css'
const app = createApp(App)
// 全局事件注册
app.config.globalProperties.$totext =function(key){
    console.log(key);
    // 你把你的翻译放在一个入口不就行了 起名字叫$t 然后把原来的注册信息删掉 然后就可以直接用了 但是我不确定行不行
    return i18n.global.t(key)
}
app.use(router).use(i18n).mount('#app')