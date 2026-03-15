<script setup>

import { useRoute } from "vue-router"
import { computed } from "vue"

const route = useRoute()

const items = computed(() =>
  route.path.split("/").filter(Boolean).map((p)=>({
    label:p
  }))
)

</script>

<template>

<Breadcrumb :model="items"/>

</template>