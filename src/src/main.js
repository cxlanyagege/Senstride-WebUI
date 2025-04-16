import { createApp } from 'vue'
import App from './App.vue'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import router from './router';

// createApp(App).mount('#app')

const app = createApp(App);

app.use(router)
app.use(Antd).mount('#app');