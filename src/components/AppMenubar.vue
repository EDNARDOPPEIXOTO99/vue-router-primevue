<script setup>

import { ref } from "vue"

const items = ref([
  {
    label: "Lar",
    icon: "pi pi-home",
    to: "/"
  },
  {
    label: "Carrinho",
    icon: "pi pi-shopping-cart",
    to: "/checkout"
  }
])

</script>

<template>

<Menubar :model="items">
  <template #item="{ item, props }">
    <router-link v-bind="props.action" :to="item.to">
      <span :class="item.icon"></span>
      <span>{{ item.label }}</span>
    </router-link>
  </template>
</Menubar>

</template>