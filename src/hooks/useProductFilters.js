import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  filterProducts,
  getCategories,
  getUniqueManufacturers,
} from '../services/catalogService';

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const brand = searchParams.get('brand') || 'all';

  const categories = useMemo(() => getCategories(), []);
  const manufacturers = useMemo(() => getUniqueManufacturers(), []);

  const filteredProducts = useMemo(
    () => filterProducts({ query, category, brand }),
    [query, category, brand]
  );

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return {
    query,
    category,
    brand,
    categories,
    manufacturers,
    filteredProducts,
    updateFilter,
    resetFilters,
  };
}
