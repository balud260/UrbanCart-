import React from 'react';

export default function FilterBar({ categories = [], selected = '', onChange }) {
  // Normalize categories dynamically to support string arrays as well as slug/name objects
  const normalizedCategories = categories.map((cat) => {
    if (!cat) return { slug: '', name: '' };
    if (typeof cat === 'string') {
      // Capitalize first letters and replace dashes
      const name = cat
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return { slug: cat, name };
    }
    if (typeof cat === 'object') {
      return { 
        slug: cat.slug || cat.name || '', 
        name: cat.name || cat.slug || '' 
      };
    }
    return { slug: String(cat), name: String(cat) };
  });

  return (
    <div id="filter-bar-container" className="w-full">
      <label id="filter-bar-label" htmlFor="category-select" className="block text-xs font-black text-zinc-500 uppercase tracking-widest mb-2 font-mono">
        Filter by Category
      </label>
      <select
        id="category-select"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full px-3.5 py-3.5 text-sm bg-white border border-zinc-300 rounded-none focus:outline-hidden focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 text-zinc-800 transition font-bold uppercase tracking-wider cursor-pointer"
      >
        <option value="">All Categories</option>
        {normalizedCategories.map((cat) => (
          <option key={cat.slug} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
