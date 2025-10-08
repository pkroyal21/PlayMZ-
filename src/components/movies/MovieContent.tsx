'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import MovieCard from '@/components/movies/MovieCard';
import FilteredMovieList from '@/components/movies/FilteredMovieList';
import type { Movie } from '@/lib/types';

interface MovieContentProps {
  movies: Movie[];
  showTrending?: boolean;
}

export default function MovieContent({ movies, showTrending = true }: MovieContentProps) {
  const trendingMovies = showTrending ? movies.slice(0, 10) : [];

  return (
    <>
      {showTrending && (
        <div className="mb-12">
          <h2 className="font-headline text-2xl font-bold mb-4">Latest Trending Movies</h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {trendingMovies.map(movie => (
                <CarouselItem
                  key={movie.id}
                  className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                >
                  <MovieCard movie={movie} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </div>
      )}

      <div>
        {!showTrending && <FilteredMovieList movies={movies} />}
        {showTrending && (
          <>
            <h2 className="font-headline text-2xl font-bold mb-4">
              All Movies
            </h2>
            <FilteredMovieList movies={movies} />
          </>
        )}
      </div>
    </>
  );
}
