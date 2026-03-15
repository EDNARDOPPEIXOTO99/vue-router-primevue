<script setup>

import { ref } from "vue"

const products = ref([
  { id:1, name:"Notebook", price:3500, stock:10 },
  { id:2, name:"Mouse Gamer", price:150, stock:30 },
  { id:3, name:"Teclado Mecânico", price:400, stock:15 }
])

</script>

<template>

<h1>Admin - Produtos</h1>

<DataTable :value="products">

  <Column field="id" header="ID"></Column>
  <Column field="name" header="Produto"></Column>
  <Column field="price" header="Preço"></Column>
  <Column field="stock" header="Estoque"></Column>

</DataTable>

</template>