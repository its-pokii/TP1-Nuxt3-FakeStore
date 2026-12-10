<script setup>
useHead({ title: 'À propos' })
</script>

<template>
  <div class="shell about">
    <h1>À propos<span>.</span></h1>
    <div class="about-copy">
      <h2>La boutique</h2>
      <p>Le Bazar est un catalogue de démonstration réalisé pour le TP 1 de développement de plateformes spécialisées. Chaque fiche présente la photo, le prix, la catégorie et la description d’un produit.</p>
      <h2>Les données</h2>
      <p>Les articles proviennent de Fake Store API. Les titres et les descriptions sont en anglais, et les prix sont affichés en dollars américains. Une copie locale permet de consulter les fiches lorsque le service est indisponible.</p>
      <h2>Le projet</h2>
      <p>Nuxt 3 gère les pages et les routes dynamiques. Les composants Vue affichent les produits, et Tailwind CSS adapte la grille à la taille de l’écran.</p>
      <NuxtLink class="action" to="/products">Parcourir le catalogue <span aria-hidden="true">→</span></NuxtLink>
    </div>
  </div>
</template>
