import MovieList from '@/components/movies/MovieList';
import { getMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import MovieCard from '@/components/movies/MovieCard';
import FilteredMovieList from '@/components/movies/FilteredMovieList';
import MovieContent from '@/components/movies/MovieContent';

export default async function Home() {
  const movies: Movie[] = await getMovies();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">
        Discover Movies
      </h1>

      <MovieContent movies={movies} />
    </div>
  );
}
