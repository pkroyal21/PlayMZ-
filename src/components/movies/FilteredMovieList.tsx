'use client';

import { useState } from 'react';
import type { Movie } from '@/lib/types';
import MovieList from '@/components/movies/MovieList';
import MovieFilters from '@/components/movies/MovieFilters';

interface FilteredMovieListProps {
  movies: Movie[];
}

function getUnique(movies: Movie[], key: 'genres' | 'year') {
    if (key === 'genres') {
        const allGenres = movies.flatMap(movie => movie.genres);
        return [...new Set(allGenres)].sort();
    }
    const allYears = movies.map(movie => movie.year);
    return [...new Set(allYears)].sort((a, b) => b - a);
}


export default function FilteredMovieList({ movies }: FilteredMovieListProps) {
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(movies);

  const allGenres = getUnique(movies, 'genres') as string[];
  const allYears = getUnique(movies, 'year') as number[];

  return (
    <div>
      <MovieFilters 
        movies={movies} 
        onFilterChange={setFilteredMovies} 
        allGenres={allGenres}
        allYears={allYears}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}
