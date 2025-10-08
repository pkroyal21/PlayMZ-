import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getMovieById, getUserData } from '@/lib/firebase';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, Users } from 'lucide-react';
import AddToWatchlistButton from '@/components/movies/AddToWatchlistButton';
import MoviePlayer from '@/components/movies/MoviePlayer';
import { cookies } from 'next/headers'; // A mock or server-side way to get user is needed

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = await getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  // This is a placeholder for getting the logged-in user on the server.
  // In a real app, you'd get this from the session. For our mock, we assume one user.
  const user = await getUserData('test-user-123');
  const initialWatchlist = user?.watchlist || [];
  
  const placeholder = { imageHint: "movie poster" }; // fallback

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="relative aspect-[2/3] w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-lg">
            <Image
              src={movie.posterUrl}
              alt={`Poster for ${movie.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <h1 className="font-headline text-4xl font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center gap-4 text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent fill-current" />
              <span>{movie.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{movie.year}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres.map((genre) => (
              <Badge key={genre} variant="secondary">{genre}</Badge>
            ))}
          </div>
          <p className="text-lg mb-6">{movie.synopsis}</p>
          <div className="mb-6">
            <h3 className="font-headline text-xl font-semibold mb-2 flex items-center gap-2">
              <Users className="w-5 h-5" /> Cast
            </h3>
            <p className="text-muted-foreground">{movie.cast.join(', ')}</p>
          </div>
          <AddToWatchlistButton movieId={movie.id} initialWatchlist={initialWatchlist} />
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="font-headline text-3xl font-bold mb-4">Watch Now</h2>
        <MoviePlayer src={movie.streamUrl} poster={movie.posterUrl} />
      </div>
    </div>
  );
}
