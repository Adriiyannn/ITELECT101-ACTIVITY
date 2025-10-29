import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import mockMovies from "../mocks/mockMovies";

// Read API key from Vite environment variable. Create a .env file with VITE_OMDB_API_KEY to use the real API.
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      // If there's no API key, try to find the movie in mock data
      if (!API_KEY) {
        const found = mockMovies.find((m) => m.imdbID === id);
        await new Promise((r) => setTimeout(r, 150));
        if (found) {
          setMovie(found);
          setError("Using mock data (no OMDb API key found). Add VITE_OMDB_API_KEY in .env to use real data.");
        } else {
          setMovie(null);
          setError("No OMDb API key and movie not found in mock data.");
        }
        return;
      }

      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);

        if (!res.ok) {
          if (res.status === 401) {
            setError("Invalid OMDb API key (401). Please check your API key.");
          } else {
            setError(`OMDb request failed: ${res.status} ${res.statusText}`);
          }
          setMovie(null);
          return;
        }

        const data = await res.json();
        if (data.Response === "True") {
          setMovie(data);
        } else {
          setMovie(null);
          setError(data.Error || "Movie not found.");
        }
      } catch (err) {
        setMovie(null);
        setError("Failed to fetch movie details.");
      }
    };
    fetchMovie();
  }, [id]);

  if (error) return <p className="text-center p-4 text-red-400">{error}</p>;

  if (!movie) return <p className="text-center p-4">Loading...</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <Link to="/" className="text-yellow-400 hover:underline mb-4 inline-block">← Back to Home</Link>
      <div className="flex flex-col md:flex-row gap-6 bg-gray-800 p-4 rounded-lg">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          className="w-full md:w-1/3 rounded"
        />
        <div>
          <h2 className="text-2xl font-bold mb-2">{movie.Title}</h2>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Released:</strong> {movie.Released}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Cast:</strong> {movie.Actors}</p>
          <p className="mt-3"><strong>Plot:</strong> {movie.Plot}</p>
        </div>
      </div>

      {/* 🔥 Bonus Feature: Trailer link (YouTube search) */}
      <div className="text-center mt-6">
        <a
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.Title)}+trailer`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-500"
        >
          Watch Trailer
        </a>
      </div>
    </div>
  );
}
