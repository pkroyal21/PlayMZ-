import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { Movie } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.imageUrl === movie.posterUrl);

  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-0 relative aspect-[2/3]">
           <Image
            src={movie.posterUrl}
            alt={`Poster for ${movie.title}`}
            width={500}
            height={750}
            className="object-cover w-full h-full"
            data-ai-hint={placeholder?.imageHint || 'movie poster'}
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Star className="w-3 h-3 text-accent-foreground fill-current" />
              {movie.rating}
            </Badge>
          </div>
        </CardContent>
        <CardFooter className="p-4 flex-grow flex items-center">
          <CardTitle className="font-headline text-lg group-hover:text-primary transition-colors">
            {movie.title}
          </CardTitle>
        </CardFooter>
      </Card>
    </Link>
  );
}
