<script setup>
const route = useRoute()
</script>

<template>
  <div class="site">
    <a class="skip" href="#contenu">Aller au contenu</a>
    <StoreHeader />
    <main id="contenu" class="shell product-main">
      <nav aria-label="Fil d’Ariane" class="crumbs">
        <NuxtLink to="/">Accueil</NuxtLink><span aria-hidden="true">/</span>
        <template v-if="route.params.id">
          <NuxtLink to="/products">Produits</NuxtLink><span aria-hidden="true">/</span>
          <span aria-current="page">Fiche produit</span>
        </template>
        <span v-else aria-current="page">Produits</span>
      </nav>
      <slot />
    </main>
    <StoreFooter />
  </div>
</template>
