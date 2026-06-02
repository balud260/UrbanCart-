import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message = "Failed to load e-commerce catalog.", onRetry }) {
  return (
    <div id="error-container" className="max-w-md mx-auto my-12 p-6 bg-rose-50 border border-rose-100 rounded-2xl text-center">
      <div id="error-icon-box" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 text-rose-600 mb-4">
        <AlertCircle id="error-icon" size={24} />
      </div>
      <h3 id="error-heading" className="text-lg font-semibold text-rose-950 font-sans mb-2">
        Something went wrong
      </h3>
      <p id="error-text" className="text-sm text-rose-700 font-sans mb-6">
        {message}
      </p>
      {onRetry && (
        <button
          id="error-retry-button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium rounded-xl shadow-xs transition"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}
    </div>
  );
}
