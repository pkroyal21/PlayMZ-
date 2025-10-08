import { getMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import MovieContent from '@/components/movies/MovieContent';
import HeroCarousel from '@/components/movies/HeroCarousel';

export default async function Home() {
  const movies: Movie[] = await getMovies();
  const heroMovies = movies.slice(0, 5); // Take first 5 for the hero carousel

  return (
    <div className="flex flex-col">
      <HeroCarousel movies={heroMovies} />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-headline text-3xl font-bold mb-6 mt-8">
          Trending Now
        </h1>
        <MovieContent movies={movies} showTrending={true} />
      </div>
    </div>
  );
}
