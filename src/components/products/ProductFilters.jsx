import { Search, RotateCcw } from 'lucide-react';

export default function ProductFilters({
  query,
  category,
  brand,
  categories,
  manufacturers,
  totalCount,
  onUpdateFilter,
  onReset,
}) {
  const hasActiveFilters = Boolean(query || category !== 'all' || brand !== 'all');

  return (
    <div className="border border-[#D5DCE4] bg-[#F6F7F9] p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Search input (Name or Part Number) */}
        <div className="md:col-span-5">
          <label
            htmlFor="catalog-search"
            className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569]"
          >
            Search by Name or Part Number
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => onUpdateFilter('q', e.target.value)}
              placeholder="e.g. A06B-6093-H152, SINAMICS S120, GOT HMI"
              className="w-full border border-[#CBD5E1] bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B2239] placeholder:text-[#94A3B8] focus:border-[#0B2239] focus:outline-none"
            />
          </div>
        </div>

        {/* Category filter */}
        <div className="md:col-span-4">
          <label
            htmlFor="catalog-category"
            className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569]"
          >
            Component Category
          </label>
          <select
            id="catalog-category"
            value={category}
            onChange={(e) => onUpdateFilter('category', e.target.value)}
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          >
            <option value="all">All Categories ({categories.length})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Manufacturer / Compatibility filter */}
        <div className="md:col-span-3">
          <label
            htmlFor="catalog-brand"
            className="block text-[11px] font-semibold uppercase tracking-wider text-[#475569]"
          >
            Brand / Make
          </label>
          <select
            id="catalog-brand"
            value={brand}
            onChange={(e) => onUpdateFilter('brand', e.target.value)}
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          >
            <option value="all">All Makes</option>
            {manufacturers.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Category Pills & Result Count */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D5DCE4] pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onUpdateFilter('category', 'all')}
            className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              category === 'all'
                ? 'bg-[#0B2239] text-white'
                : 'border border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0B2239] hover:text-[#0B2239]'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onUpdateFilter('category', cat.id)}
              className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                category === cat.id
                  ? 'bg-[#0B2239] text-white'
                  : 'border border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0B2239] hover:text-[#0B2239]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[#475569]">
            Showing <strong className="text-[#0B2239]">{totalCount}</strong>{' '}
            {totalCount === 1 ? 'entry' : 'entries'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2239] underline decoration-[#E86400] decoration-2 underline-offset-4 hover:text-[#1A3A5C]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
