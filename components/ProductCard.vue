<script setup>
import { categoryLabel, formatPrice, productImage } from '~/utils/catalogue'
defineProps({ product: { type: Object, required: true } })
</script>

<template>
  <article class="product-card">
    <NuxtLink :to="'/products/' + product.id" class="product-link">
      <div class="card-photo">
        <img :src="productImage(product)" :alt="product.title" loading="lazy" width="320" height="230">
      </div>
      <div class="card-info">
        <span class="category">{{ categoryLabel(product.category) }}</span>
        <h3>{{ product.title.trim() }}</h3>
        <div class="card-bottom">
          <span class="price">{{ formatPrice(product.price) }}</span>
          <span class="detail-link">Voir les détails <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>
