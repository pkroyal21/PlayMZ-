'use client';

import * as React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';
import Link from 'next/link';
import type { Movie } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface HeroCarouselProps {
  movies: Movie[];
}

export default function HeroCarousel({ movies }: HeroCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{
        loop: true,
      }}
    >
      <CarouselContent>
        {movies.map((movie, index) => {
          const placeholder = PlaceHolderImages.find(
            (p) => p.id === `movie_hero_${movie.id}`
          );
          return (
            <CarouselItem key={index}>
              <div className="relative w-full h-[60vh] md:h-[80vh]">
                <Image
                  src={placeholder?.imageUrl || movie.posterUrl}
                  alt={`Promotional image for ${movie.title}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  data-ai-hint={placeholder?.imageHint || 'movie scene'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent"></div>
                <div className="absolute inset-0 flex items-end p-8 md:p-16">
                  <div className="w-full md:w-2/3 lg:w-1/2 text-white">
                    <h2 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
                      {movie.title}
                    </h2>
                    <div className="flex items-center gap-4 my-4 text-lg">
                      <span>{movie.year}</span>
                      <div className="flex flex-wrap gap-2">
                        {movie.genres.slice(0, 3).map((genre) => (
                          <Badge key={genre} variant="secondary">
                            {genre}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <p className="hidden md:block text-base drop-shadow-md mb-6 leading-relaxed">
                      {movie.synopsis.length > 150
                        ? `${movie.synopsis.substring(0, 150)}...`
                        : movie.synopsis}
                    </p>
                    <Button asChild size="lg">
                      <Link href={`/movie/${movie.id}`}>
                        <PlayCircle className="mr-2 h-6 w-6" />
                        Play Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
    </Carousel>
  );
}
