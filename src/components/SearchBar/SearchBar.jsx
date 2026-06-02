import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div id="search-bar-wrapper" className="relative w-full">
      <div id="search-icon-container" className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
        <Search size={18} />
      </div>
      <input
        id="search-input"
        type="text"
        placeholder="Search products by brand, name or category..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-10 pr-10 py-3.5 text-sm bg-white border border-zinc-300 rounded-none focus:outline-hidden focus:border-zinc-950 focus:ring-1 focus:ring-zinc-950 placeholder-zinc-400 font-medium transition"
      />
      {value && (
        <button
          id="search-clear-button"
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
