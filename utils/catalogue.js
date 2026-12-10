import products from '~/data/products.json'

export const savedProducts = products

export function productImage(product) {
  const stored = products.find(item => item.id === product.id && item.image === product.image)
  return stored ? '/images/' + product.id + '.webp' : product.image
}

const categories = {
  "men's clothing": 'Mode homme',
  "women's clothing": 'Mode femme',
  jewelery: 'Bijoux',
  electronics: 'Électronique'
}

export function categoryLabel(category) {
  return categories[category] || category
}

const dollars = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'USD'
})

export function formatPrice(price) {
  return dollars.format(price)
}
