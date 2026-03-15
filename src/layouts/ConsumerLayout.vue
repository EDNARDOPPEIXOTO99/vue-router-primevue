<script setup>

import AppMenubar from "../components/AppMenubar.vue"
import Breadcrumbs from "../components/Breadcrumbs.vue"

</script>

<template>

<AppMenubar/>

<div class="p-4">

<Breadcrumbs/>

<router-view/>

</div>

</template>