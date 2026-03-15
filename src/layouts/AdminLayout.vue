<script setup>

import { ref } from "vue"

const items = ref([
  { label: "Produtos", icon: "pi pi-box", to: "/admin/products" },
  { label: "Relatórios", icon: "pi pi-chart-bar", to: "/admin/reports" }
])

</script>

<template>

<div style="display:flex">

  <!-- SIDEBAR -->

  <div style="width:220px;background:#f4f4f4;padding:20px">

    <h2>Painel Admin</h2>

    <ul style="list-style:none;padding:0">

      <li v-for="item in items" :key="item.label" style="margin-bottom:10px">

        <router-link :to="item.to">

          <i :class="item.icon"></i>
          {{ item.label }}

        </router-link>

      </li>

    </ul>

  </div>

  <!-- CONTEÚDO -->

  <div style="flex:1;padding:20px">

    <router-view/>

  </div>

</div>

</template>