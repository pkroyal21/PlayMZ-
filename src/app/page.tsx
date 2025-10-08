import MovieList from '@/components/movies/MovieList';
import { getMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';

export default async function Home() {
  const movies: Movie[] = await getMovies();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">Popular Movies</h1>
      <MovieList movies={movies} />
    </div>
  );
}
