import React, { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";
import mockMovies from "../mocks/mockMovies";

// Read API key from Vite environment variable. Create a .env file with VITE_OMDB_API_KEY to use the real API.
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (query = "Avengers") => {
    setLoading(true);
    setError("");

    // If no API key is provided in the environment, use mock data so the app still works in dev.
    if (!API_KEY) {
      // simulate network latency slightly for UX
      await new Promise((r) => setTimeout(r, 250));
      setMovies(mockMovies.filter((m) => m.Title.toLowerCase().includes(query.toLowerCase())));
      setError("Using mock data (no OMDb API key found). Add VITE_OMDB_API_KEY in .env to use real data.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);

      // Handle HTTP-level errors (e.g. 401 for invalid API key)
      if (!res.ok) {
        setMovies([]);
        if (res.status === 401) {
          setError("Invalid OMDb API key (401). Please check your API key.");
        } else {
          setError(`OMDb request failed: ${res.status} ${res.statusText}`);
        }
        return;
      }

      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]); // clear old results
        setError(data.Error || "No movies found.");
      }
    } catch (err) {
      setMovies([]);
      setError("Failed to fetch movies.");
    } finally {
      setLoading(false);
    }
  };

  // Load default movies on first render
  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  return (
    <div className="p-4">
      <SearchBar onSearch={fetchMovies} />

      {loading && <p className="text-center text-gray-400 mt-4">Loading...</p>}
      {error && <p className="text-center text-red-500 mt-4">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
