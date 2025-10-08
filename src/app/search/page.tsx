import FilteredMovieList from '@/components/movies/FilteredMovieList';
import { searchMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function SearchResults({ query }: { query: string }) {
  const movies = await searchMovies(query);
  if (movies.length === 0) {
    return <p className="text-muted-foreground">No movies found for &quot;{query}&quot;.</p>;
  }
  return <FilteredMovieList movies={movies} />;
}

function SearchSkeleton() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-2">
                    <Skeleton className="aspect-[2/3] w-full" />
                    <Skeleton className="h-6 w-3/4" />
                </div>
            ))}
        </div>
    )
}

export default function SearchPage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
  };
}) {
  const query = searchParams?.query || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">
        Search Results for &quot;{query}&quot;
      </h1>
      <Suspense fallback={<SearchSkeleton />}>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}
