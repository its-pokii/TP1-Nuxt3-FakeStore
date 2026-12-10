<script setup>
definePageMeta({
  layout: 'product',
  key: route => route.path,
  validate: route => /^[1-9]\d*$/.test(String(route.params.id))
})
const id = String(useRoute().params.id)
const { data, status, refresh } = await useStoreProducts(id)
useHead(() => ({ title: data.value.value?.title || 'Fiche produit' }))
</script>

<template>
  <div>
    <div v-if="data.saved" class="notice" role="status">
      <span>{{ data.value ? 'API indisponible. Vous consultez la fiche enregistrée.' : 'API indisponible. Ce produit ne figure pas dans la copie locale.' }}</span>
      <button type="button" :disabled="status === 'pending'" @click="refresh()">Réessayer</button>
    </div>
    <ProductDetails v-if="data.value" :product="data.value" />
    <p v-else-if="status === 'pending' || status === 'idle'" role="status">Chargement du produit…</p>
    <div v-else class="empty">
      <h1>{{ data.saved ? 'Fiche indisponible' : 'Produit introuvable' }}</h1>
      <NuxtLink to="/products" class="text-link">← Retour au catalogue</NuxtLink>
    </div>
  </div>
</template>
