# Le Bazar · TP 1 Nuxt 3

Mini-boutique en français réalisée avec Nuxt 3, Vue et le module Tailwind CSS du TP. Les produits, descriptions en anglais et prix en USD proviennent de Fake Store API.

## Lancer le projet sur son ordinateur

1. Installer Node.js 24 LTS, avec npm.
2. Décompresser le ZIP et ouvrir le dossier qui contient `package.json` dans VS Code.
3. Ouvrir le terminal intégré et exécuter les deux commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée dans le terminal, généralement <http://localhost:3000>. Laisser le terminal ouvert et utiliser Ctrl+C pour arrêter le serveur.

## Parcours de vérification

- Ouvrir l’accueil puis cliquer sur **Découvrir le catalogue**.
- Ouvrir **Voir les détails** sur deux produits différents. L’adresse et le contenu doivent changer pour chaque produit.
- Essayer directement `/products/3`. La fiche présente l’image, le titre, le prix, la catégorie et la description de la veste.
- Cliquer sur **Retour au catalogue** puis ouvrir **À propos**.
- En cas de panne de l’API, un message signale l’affichage de la copie locale. **Réessayer** relance la requête.

## Organisation

| Élément | Rôle |
| --- | --- |
| `pages/index.vue`, `pages/about.vue` | Accueil et présentation du projet |
| `pages/products/index.vue` | Liste des produits |
| `pages/products/[id].vue` | Fiche dynamique, par exemple `/products/3` |
| `layouts/default.vue`, `layouts/Product.vue` | Mise en page générale et mise en page des produits |
| `components/ProductCard.vue`, `components/ProductDetails.vue` | Carte du catalogue et fiche détaillée |
| `composables/useStoreProducts.js` | Requêtes vers l’API, gestion des erreurs et repli local |
| `data/products.json`, `public/images/` | Copie des 20 produits et images optimisées pour le TP |
| `assets/css/tailwind.css`, `assets/css/store.css` | Base Tailwind du squelette et styles de la boutique |

Le catalogue appelle `https://fakestoreapi.com/products`. Une fiche appelle `https://fakestoreapi.com/products/{id}`. Le navigateur actualise les données lors de l’ouverture de la page. La copie locale fournit le premier affichage et reste disponible si la requête échoue.

## Publier avec GitHub et Netlify

1. Créer un dépôt vide sur GitHub.
2. Dans le terminal du projet, initialiser Git et envoyer le contenu. Remplacer l’adresse après « git remote add origin » par l’URL de votre dépôt.

```sh
git init
git add .
git commit -m "TP 1 - Boutique Nuxt 3"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/VOTRE-DEPOT.git
git push -u origin main
```

3. Sur Netlify, importer un projet existant depuis GitHub et sélectionner le dépôt. Si le dossier du projet est à la racine du dépôt, laisser le répertoire de base vide.
4. La configuration fournie dans `netlify.toml` utilise `npm run generate` comme commande de construction et `.output/public` comme dossier à publier. Lancer le déploiement.
5. Ouvrir le lien Netlify obtenu et vérifier directement la page `/products/3`.

Pour tester la génération avant publication, exécuter `npm run generate`, puis `npm run preview`.

## Sources

- [Énoncé de référence et squelette de l’enseignant](https://github.com/abentajer/nuxt-tp-1)
- [Données et images des produits](https://fakestoreapi.com/)
- Les polices DM Sans et DM Serif Text sont accompagnées de leurs licences dans `public/fonts/`.
