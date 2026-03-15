<template>

<h1 class="text-2xl mb-3">
Produto {{ $route.params.id }}
</h1>

<Button label="Ir para Checkout" @click="$router.push('/checkout')" />

</template>

<script setup>

import Button from "primevue/button"

</script>