import React from 'react';

export default function SortBar({ selected = '', onChange }) {
  const sortOptions = [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'title-asc', label: 'Title: A to Z' },
    { value: 'title-desc', label: 'Title: Z to A' },
  ];

  return (
    <div id="sort-bar-container" className="w-full">
      <label id="sort-bar-label" htmlFor="sort-select" className="block text-xs font-black text-zinc-500 uppercase tracking-widest mb-2 font-mono">
        Sort Products
      </label>
      <select
        id="sort-select"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full px-3.5 py-3.5 text-sm bg-white border border-zinc-300 rounded-none focus:outline-hidden focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 text-zinc-800 transition font-bold uppercase tracking-wider cursor-pointer font-sans"
      >
        <option value="">Default sorting</option>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
