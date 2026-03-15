import { createRouter, createWebHistory } from "vue-router"

import ConsumerLayout from "../layouts/ConsumerLayout.vue"
import AdminLayout from "../layouts/AdminLayout.vue"

import Home from "../views/Home.vue"
import ProductDetails from "../views/ProductDetails.vue"
import Checkout from "../views/Checkout.vue"

import AdminProducts from "../views/AdminProducts.vue"
import AdminReports from "../views/AdminReports.vue"

import NotFound from "../views/NotFound.vue"

import auth from "../store/auth"

const routes = [

{
path:"/",
component:ConsumerLayout,
children:[
{
path:"",
component:Home
},
{
path:"product/:id",
component:ProductDetails
},
{
path:"checkout",
component:Checkout,
meta:{requiresAuth:true}
}
]
},

{
path:"/admin",
component:AdminLayout,
meta:{requiresRole:"ADMIN"},
children:[
{
path:"products",
component:AdminProducts
},
{
path:"reports",
component:AdminReports
}
]
},

{
path:"/:pathMatch(.*)*",
component:NotFound
}

]

const router = createRouter({

history:createWebHistory(),
routes

})

router.beforeEach((to,from,next)=>{

if(to.meta.requiresAuth && !auth.isAuthenticated){

alert("Usuário não autenticado")
return next("/")

}

if(to.meta.requiresRole && auth.role !== "ADMIN"){

alert("Acesso negado")
return next("/")

}

next()

})

export default router