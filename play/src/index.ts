import { ElCollapseTransition } from 'element-plus'

import '@/tailwind.css'
import 'element-plus/dist/index.css'
import '@pungfe/element/style.css'
import { createApp } from 'vue'

import App from '@/app.vue'
const app = createApp(App)

app.use(ElCollapseTransition)

app.mount('#app')
