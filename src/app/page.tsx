import { getMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import MovieContent from '@/components/movies/MovieContent';

export default async function Home() {
  const movies: Movie[] = await getMovies();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">
        Trending Now
      </h1>

      <MovieContent movies={movies} showTrending={true} />
    </div>
  );
}
