'use client';

import { useState, useEffect, useTransition } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { toggleWatchlistAction } from '@/lib/actions';
import { useRouter } from 'next/navigation';

interface AddToWatchlistButtonProps {
  movieId: string;
  initialWatchlist: string[];
}

export default function AddToWatchlistButton({ movieId, initialWatchlist }: AddToWatchlistButtonProps) {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [watchlist, setWatchlist] = useState(initialWatchlist);

  useEffect(() => {
    setWatchlist(initialWatchlist);
  }, [initialWatchlist]);

  const isInWatchlist = watchlist.includes(movieId);

  const handleToggleWatchlist = () => {
    if (!user) {
      router.push('/login');
      return;
    }

    startTransition(async () => {
      const result = await toggleWatchlistAction(user.uid, movieId);
      if (result.success && result.watchlist) {
        setWatchlist(result.watchlist);
        toast({
          title: isInWatchlist ? 'Removed from watchlist' : 'Added to watchlist',
          description: `The movie has been ${isInWatchlist ? 'removed from' : 'added to'} your watchlist.`,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  if (loading) {
    return <Button size="lg" disabled><div className="w-20 h-6 bg-muted rounded animate-pulse" /></Button>;
  }

  return (
    <Button size="lg" onClick={handleToggleWatchlist} disabled={isPending}>
      <Heart className={`mr-2 h-5 w-5 ${isInWatchlist ? 'fill-current text-red-500' : ''}`} />
      {isPending ? 'Updating...' : isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
    </Button>
  );
}
