import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Footer from "./components/Footer";

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;

const App = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("Avengers");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies(query);
  }, []);

  const fetchMovies = async (title) => {
    try {
      const res = await fetch(`${API_URL}&s=${encodeURIComponent(title)}`);
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError("No movies found.");
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      setMovies([]);
      setError("Failed to fetch movies.");
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      fetchMovies(query);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />
      <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
      <main className="flex-grow p-4">
        {error ? (
          <p className="text-center mt-10">{error}</p>
        ) : (
          <MovieList movies={movies} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
