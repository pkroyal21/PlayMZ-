'use client';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { getRecommendationsAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { searchMovies } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import FilteredMovieList from '@/components/movies/FilteredMovieList';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';

export default function RecommendationsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [preferences, setPreferences] = useState('');
  const [recommendedMovies, setRecommendedMovies] = useState<Movie[] | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push('/login');
      return;
    }

    startTransition(async () => {
      const result = await getRecommendationsAction(user.uid, preferences);
      if (result.success && result.data) {
        // The AI returns a list of titles. We need to find the movie objects.
        const allRecommendedMovies: Movie[] = [];
        for (const title of result.data) {
          const foundMovies = await searchMovies(title);
          if (foundMovies.length > 0) {
            allRecommendedMovies.push(foundMovies[0]);
          }
        }
        setRecommendedMovies(allRecommendedMovies);
      } else {
        toast({
          variant: 'destructive',
          title: 'Could not get recommendations',
          description: result.error,
        });
      }
    });
  };
  
  if (authLoading) {
    return (
        <div className="container mx-auto px-4 py-8 space-y-6">
            <Skeleton className="h-10 w-1/3" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-10 w-40" />
        </div>
    )
  }

  if (!user) {
    // A simple message, as router.push will handle the redirect.
     return (
        <div className="container mx-auto px-4 py-8 text-center">
            <p>Please log in to see your recommendations.</p>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-4">For You</h1>
      <p className="text-muted-foreground mb-6">
        Get personalized movie recommendations based on your taste.
      </p>

      <form onSubmit={handleSubmit} className="mb-8 p-6 border rounded-lg bg-card">
        <div className="space-y-4">
          <div>
            <Label htmlFor="preferences" className="text-lg font-semibold font-headline">Your Preferences</Label>
            <p className="text-sm text-muted-foreground mb-2">
              Tell us what you like (e.g., "sci-fi movies with great visuals", "comedies starring Adam Sandler", "mind-bending thrillers").
            </p>
            <Input
              id="preferences"
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              placeholder="e.g., action movies from the 90s"
              disabled={isPending}
            />
          </div>
          <Button type="submit" disabled={isPending}>
            <Sparkles className="mr-2 h-4 w-4"/>
            {isPending ? 'Generating...' : 'Get Recommendations'}
          </Button>
        </div>
      </form>

      {isPending && (
         <div>
            <h2 className="font-headline text-2xl font-bold mb-4">Just for you...</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="aspect-[2/3] w-full" />
                        <Skeleton className="h-6 w-3/4" />
                    </div>
                ))}
            </div>
        </div>
      )}
      
      {recommendedMovies && (
        <div>
          <h2 className="font-headline text-2xl font-bold mb-4">Your Recommendations</h2>
          <FilteredMovieList movies={recommendedMovies} />
        </div>
      )}
    </div>
  );
}
