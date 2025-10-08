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

export default async function Home() {
  const movies: Movie[] = await getMovies();
  const trendingMovies = movies.slice(0, 10);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">
        Discover Movies
      </h1>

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

      <div>
        <h2 className="font-headline text-2xl font-bold mb-4">
          All Movies
        </h2>
        <FilteredMovieList movies={movies} />
      </div>
    </div>
  );
}
