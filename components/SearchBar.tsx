import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <div className="bg-bg-card p-6 rounded-xl shadow-lg border border-gray-800">
      <form onSubmit={handleSubmit}>
        <label htmlFor="search-query" className="block text-lg font-serif font-medium text-text-primary mb-2">
          Enter Your Question
        </label>
        <textarea
          id="search-query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Analyze fraud from legal, biblical, psychological, and astrological perspectives."
          className="w-full h-28 p-3 bg-gray-900 border border-gray-700 text-text-primary rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200 resize-none placeholder-gray-500"
          disabled={isLoading}
        />
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-6 py-2.5 bg-brand-primary text-white font-bold rounded-lg shadow-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-700 disabled:cursor-not-allowed transition duration-300 ease-in-out"
          >
            {isLoading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>
      </form>
    </div>
  );
};