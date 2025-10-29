import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mt-4">
      <input
        type="text"
        placeholder="Search for a movie..."
        className="w-3/4 sm:w-1/2 p-2 rounded-l-md text-black focus:outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        type="submit"
        className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 rounded-r-md font-semibold"
      >
        Search
      </button>
    </form>
  );
}
