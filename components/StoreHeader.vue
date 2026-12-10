<script setup>
const route = useRoute()
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <NuxtLink to="/" class="brand" aria-label="Le Bazar, accueil">
        <span class="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
        Le Bazar<span class="brand-dot" aria-hidden="true">.</span>
      </NuxtLink>
      <nav aria-label="Menu principal">
        <NuxtLink to="/" exact-active-class="nav-current">Accueil</NuxtLink>
        <NuxtLink to="/products" :class="{ 'nav-current': route.path.startsWith('/products') }">Produits</NuxtLink>
        <NuxtLink to="/about" exact-active-class="nav-current">À propos</NuxtLink>
      </nav>
    </div>
  </header>
</template>
