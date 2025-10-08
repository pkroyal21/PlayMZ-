'use client';

import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Movie } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface MovieFiltersProps {
  movies: Movie[];
  onFilterChange: (filteredMovies: Movie[]) => void;
  allGenres: string[];
  allYears: number[];
}

export default function MovieFilters({ movies, onFilterChange, allGenres, allYears }: MovieFiltersProps) {
  const [selectedGenre, setSelectedGenre] = React.useState('all');
  const [selectedYear, setSelectedYear] = React.useState('all');

  React.useEffect(() => {
    let filtered = movies;

    if (selectedGenre !== 'all') {
      filtered = filtered.filter(movie => movie.genres.includes(selectedGenre));
    }

    if (selectedYear !== 'all') {
      filtered = filtered.filter(movie => movie.year === parseInt(selectedYear, 10));
    }

    onFilterChange(filtered);
  }, [selectedGenre, selectedYear, movies, onFilterChange]);
  
  const handleReset = () => {
    setSelectedGenre('all');
    setSelectedYear('all');
  };

  return (
    <div className="flex flex-wrap gap-4 mb-6 p-4 border rounded-lg bg-card items-center">
      <h3 className="font-headline text-lg font-semibold">Filters</h3>
      <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            {allGenres.map(genre => (
              <SelectItem key={genre} value={genre}>{genre}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a year" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {allYears.map(year => (
              <SelectItem key={year} value={String(year)}>{year}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleReset} variant="ghost">Reset</Button>
      </div>
    </div>
  );
}
