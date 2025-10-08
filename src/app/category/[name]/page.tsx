import { getMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import MovieContent from '@/components/movies/MovieContent';
import { notFound } from 'next/navigation';

async function CategoryResults({ category }: { category: string }) {
  const allMovies: Movie[] = await getMovies();
  
  // "Movie" is a special case, we'll show all movies. Others are genres.
  const movies = category.toLowerCase() === 'movie' 
    ? allMovies
    : allMovies.filter(movie => 
        movie.genres.some(genre => genre.toLowerCase() === category.toLowerCase())
      );

  if (movies.length === 0) {
    // For now, some categories don't have movies. We can show a message or redirect.
    // Let's show a message.
    const validGenres = ["Movie", "Sci-Fi", "Action", "Comedy", "Horror", "Romance", "Crime", "Drama", "Adventure", "Family", "Animation", "Thriller"];
    if (!validGenres.map(v => v.toLowerCase()).includes(category.toLowerCase())) {
        return <p className="text-muted-foreground">The category "{decodeURIComponent(category)}" does not exist.</p>;
    }
     return <p className="text-muted-foreground">No movies found for &quot;{decodeURIComponent(category)}&quot;.</p>;
  }

  // We can reuse MovieContent but we will hide the top carousel and just show the filtered list.
  return (
     <div>
        <h2 className="font-headline text-2xl font-bold mb-4">
          All Movies in &quot;{decodeURIComponent(category)}&quot;
        </h2>
        <MovieContent movies={movies} showTrending={false} />
      </div>
  );
}

function CategorySkeleton() {
    return (
        <div className="space-y-8">
            <Skeleton className="h-8 w-1/4" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="aspect-[2/3] w-full" />
                        <Skeleton className="h-6 w-3/4" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function CategoryPage({
  params,
}: {
  params: {
    name?: string;
  };
}) {
  const category = params?.name || '';
  if (!category) {
      notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">
        Category: {decodeURIComponent(category)}
      </h1>
      <Suspense fallback={<CategorySkeleton />}>
        <CategoryResults category={decodeURIComponent(category)} />
      </Suspense>
    </div>
  );
}
