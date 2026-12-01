import { PRODUCTS } from '../data/products';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { SERVICES_LIST } from '../data/services';
import { INDUSTRIES_LIST } from '../data/industries';

/**
 * Data Access Layer (Catalog Service)
 * -----------------------------------
 * Currently backed by local data modules in src/data/.
 * Page components call these functions rather than coupling directly to raw arrays,
 * making future migration to Spring Boot REST endpoints seamless.
 */

export function getCategories() {
  return PRODUCT_CATEGORIES;
}

export function getCategoryById(categoryId) {
  return PRODUCT_CATEGORIES.find((cat) => cat.id === categoryId) || null;
}

export function getAllProducts() {
  return PRODUCTS;
}

export function getFeaturedProducts(limit = 6) {
  return PRODUCTS.filter((product) => product.featured).slice(0, limit);
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  const sameCategory = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const fallback = PRODUCTS.filter(
    (item) => item.id !== product.id && !sameCategory.some((c) => c.id === item.id)
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getUniqueManufacturers() {
  const brands = PRODUCTS.map((p) => p.brand).filter(Boolean);
  return Array.from(new Set(brands)).sort();
}

export function filterProducts({ query = '', category = 'all', brand = 'all' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return PRODUCTS.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesBrand = brand === 'all' || product.brand === brand;

    if (!normalizedQuery) {
      return matchesCategory && matchesBrand;
    }

    const haystack = [
      product.name,
      product.partNumber,
      product.brand,
      product.description,
      ...(product.compatibility || []),
    ]
      .join(' ')
      .toLowerCase();

    return matchesCategory && matchesBrand && haystack.includes(normalizedQuery);
  });
}

export function getServices() {
  return SERVICES_LIST;
}

export function getIndustries() {
  return INDUSTRIES_LIST;
}
