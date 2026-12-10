<script setup>
import { categoryLabel, formatPrice, productImage } from '~/utils/catalogue'
defineProps({ product: { type: Object, required: true } })
</script>

<template>
  <article class="detail-grid">
    <div class="detail-photo">
      <img :src="productImage(product)" :alt="product.title" width="580" height="520">
    </div>
    <div class="detail-copy">
      <p class="category">{{ categoryLabel(product.category) }}</p>
      <h1>{{ product.title.trim() }}</h1>
      <p class="detail-price">{{ formatPrice(product.price) }}</p>
      <section class="description">
        <h2>Description</h2>
        <p lang="en">{{ product.description }}</p>
      </section>
      <NuxtLink to="/products" class="text-link">← Retour au catalogue</NuxtLink>
    </div>
  </article>
</template>
