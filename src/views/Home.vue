<script setup>

import { ref, onMounted } from "vue"

import Card from "primevue/card"
import Button from "primevue/button"
import Skeleton from "primevue/skeleton"

const loading = ref(true)

const products = ref([])

onMounted(() => {

setTimeout(() => {

products.value = [
{ id:1, name:"Notebook", price:3500 },
{ id:2, name:"Mouse Gamer", price:150 },
{ id:3, name:"Teclado Mecânico", price:400 }
]

loading.value = false

},1500)

})

</script>

<template>

<h1 class="text-3xl mb-6">
Home - Vitrine
</h1>

<!-- LOADING -->

<div v-if="loading" class="grid grid-cols-3 gap-4">

<div v-for="n in 3" :key="n">

<Skeleton width="100%" height="150px" class="mb-2"/>

<Skeleton width="70%" height="20px" class="mb-2"/>

<Skeleton width="40%" height="20px"/>

</div>

</div>

<!-- PRODUTOS -->

<div v-else class="grid grid-cols-3 gap-4">

<Card v-for="product in products" :key="product.id">

<template #title>
{{ product.name }}
</template>

<template #content>

<p class="mb-4 text-lg font-bold">
R$ {{ product.price }}
</p>

<router-link :to="'/product/' + product.id">

<Button label="Ver Produto"/>

</router-link>

</template>

</Card>

</div>

</template>