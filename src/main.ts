import { createApp } from "vue"
import App from "./App.vue"
import router from "./router"

import PrimeVue from "primevue/config"

import Card from "primevue/card"
import Button from "primevue/button"
import Menubar from "primevue/menubar"
import DataTable from "primevue/datatable"
import Column from "primevue/column"
import Breadcrumb from "primevue/breadcrumb"

import "primevue/resources/themes/lara-light-blue/theme.css"
import "primevue/resources/primevue.min.css"
import "primeicons/primeicons.css"

const app = createApp(App)

app.use(router)
app.use(PrimeVue)

app.component("Card", Card)
app.component("Button", Button)
app.component("Menubar", Menubar)
app.component("DataTable", DataTable)
app.component("Column", Column)
app.component("Breadcrumb", Breadcrumb)

app.mount("#app")