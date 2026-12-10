import { savedProducts } from '~/utils/catalogue'

// Sans identifiant, on lit la liste. Avec un identifiant, on lit une seule fiche.
export function useStoreProducts(id) {
  const isDetail = id !== undefined
  const initial = isDetail
    ? savedProducts.find(item => String(item.id) === id) ?? null
    : savedProducts
  const path = isDetail ? '/products/' + encodeURIComponent(id) : '/products'

  return useAsyncData(path, async () => {
    try {
      const value = await $fetch('https://fakestoreapi.com' + path, {
        timeout: 5000,
        retry: 0
      })
      if (isDetail && (value == null || value === '')) {
        return { value: null, saved: false }
      }
      if (isDetail ? String(value.id) !== id : !Array.isArray(value)) {
        throw new Error('Réponse API inattendue')
      }
      return { value, saved: false }
    } catch (error) {
      if (isDetail && error.response?.status === 404) {
        return { value: null, saved: false }
      }
      return { value: initial, saved: true }
    }
  }, {
    server: false,
    default: () => ({ value: initial, saved: false })
  })
}
