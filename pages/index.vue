<script setup>
import { savedProducts } from '~/utils/catalogue'
useHead({ title: 'Accueil' })
const selection = [3, 6, 13].map(id => savedProducts.find(product => product.id === id))
</script>

<template>
  <div class="shell home">
    <section class="hero">
      <div class="hero-copy">
        <h1>Le grand<br>bazar<span>.</span></h1>
        <p>Mode, bijoux et électronique.<br>Explorez les rayons de notre boutique.</p>
        <NuxtLink class="action" to="/products">Découvrir le catalogue <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <NuxtLink to="/products/1" class="hero-photo" aria-label="Voir la fiche du sac Fjällräven Foldsack No. 1">
        <img src="/images/1.webp" alt="Sac à dos bleu marine Fjällräven Foldsack No. 1" width="450" height="450" fetchpriority="high">
        <div class="feature-caption">
          <div><span class="category">Mode homme</span><strong>Foldsack No. 1</strong></div>
          <span class="round-arrow" aria-hidden="true">↗</span>
        </div>
      </NuxtLink>
    </section>
    <section aria-labelledby="selection">
      <div class="section-head">
        <h2 id="selection">La sélection</h2>
        <NuxtLink class="text-link" to="/products">Tout voir <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="item in selection" :key="item.id" :product="item" />
      </div>
    </section>
  </div>
</template>
