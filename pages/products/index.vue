<script setup>
definePageMeta({ layout: 'product' })
useHead({ title: 'Catalogue' })
const { data, status, refresh } = await useStoreProducts()
</script>

<template>
  <section>
    <div class="section-head catalogue-head">
      <h1>Le catalogue<span>.</span></h1>
      <p>{{ data.value.length }} produit{{ data.value.length === 1 ? '' : 's' }}</p>
    </div>
    <div v-if="data.saved" class="notice" role="status">
      <span>API indisponible. Vous consultez la copie locale du catalogue.</span>
      <button type="button" :disabled="status === 'pending'" @click="refresh()">Réessayer</button>
    </div>
    <div v-if="data.value.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <ProductCard v-for="product in data.value" :key="product.id" :product="product" />
    </div>
    <p v-else>Aucun produit à afficher.</p>
  </section>
</template>
