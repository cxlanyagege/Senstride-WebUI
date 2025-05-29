import { createApp } from 'vue'
import App from './App.vue'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import router from './router';
import "leaflet/dist/leaflet.css";
import { initFontSize } from './services/fontSizeService';

const app = createApp(App);
initFontSize();    // Initialize font size service

app.use(router)
app.use(Antd).mount('#app');