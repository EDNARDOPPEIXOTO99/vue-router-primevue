<script setup>

import Chart from "primevue/chart"

const data = {

labels:["Jan","Fev","Mar","Abr"],

datasets:[

{
label:"Vendas",

data:[5000,8000,12000,15000],

backgroundColor:"#42A5F5"

}

]

}

</script>

<template>

<h1 class="text-3xl mb-4">
Relatórios de Vendas
</h1>

<Chart type="bar" :data="data"/>

</template>