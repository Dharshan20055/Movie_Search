import React from "react";
import MovieCard from "../MovieCard/MovieCard";
import "./MovieList.css";

function MovieList({movies}){
    return(
        <div className="movie-grid">
            {movies.map((movie)=>(
                <MovieCard key={movie.imdbID} movie={movie}/>
            ))}
        </div>
    );
}
export default MovieList;