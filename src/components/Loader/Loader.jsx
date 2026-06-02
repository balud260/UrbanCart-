import React from 'react';

export default function Loader() {
  return (
    <div id="loader-container" className="flex flex-col items-center justify-center min-h-[400px] py-12">
      <div 
        id="loader-spinner" 
        className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"
      ></div>
      <p id="loader-text" className="mt-4 text-sm font-medium text-gray-500 font-sans">
        Loading amazing products...
      </p>
    </div>
  );
}
