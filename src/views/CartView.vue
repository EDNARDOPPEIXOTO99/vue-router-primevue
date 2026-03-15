<script setup>

import { ref, computed } from "vue"

const cart = ref([
  { id:1, name:"Notebook", price:3500 },
  { id:2, name:"Mouse Gamer", price:150 }
])

const total = computed(()=>{
  return cart.value.reduce((sum,item)=> sum + item.price ,0)
})

</script>

<template>

<h1>Carrinho</h1>

<ul>
  <li v-for="item in cart" :key="item.id">
    {{ item.name }} - R$ {{ item.price }}
  </li>
</ul>

<h2>Total: R$ {{ total }}</h2>

<Button label="Finalizar Compra"/>

</template>