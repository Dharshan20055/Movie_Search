import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar/SearchBar";
import MovieList from "./components/MovieList/MovieList";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [allMovies, setAllMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "2d0c3673";

  useEffect(() => {
    const fetchInitialMovies = async () => {
      setLoading(true);
      setError("");
      try {
        const terms = ["marvel", "star wars", "disney", "action"];
        const results = await Promise.all(
          terms.map(term =>
            fetch(`https://www.omdbapi.com/?s=${term}&apikey=${API_KEY}`)
              .then(res => res.json())
          )
        );

        const combinedMovies = results.flatMap(res => res.Search || []);
        const uniqueMovies = Array.from(
          new Map(combinedMovies.map(movie => [movie.imdbID, movie])).values()
        );

        setAllMovies(uniqueMovies);
        setFilteredMovies(uniqueMovies);
      } catch (err) {
        setError("Failed to load initial movies. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialMovies();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredMovies(allMovies);
      return;
    }

    const filtered = allMovies.filter((movie) =>
      movie.Title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMovies(filtered);
  }, [searchTerm, allMovies]);

  return (
    <div className="app">
      <header>
        <h1>🎬 Movie Explorer</h1>
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </header>

      <main>
        {loading && <div className="loading">Loading movie library...</div>}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && filteredMovies.length === 0 && searchTerm && (
          <div className="no-results">
            No movies in library match "<span>{searchTerm}</span>"
          </div>
        )}

        {!loading && <MovieList movies={filteredMovies} />}
      </main>

    </div>
  );
}

export default App;