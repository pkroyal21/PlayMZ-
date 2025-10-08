'use client';

interface MoviePlayerProps {
  src: string;
  poster: string;
}

export default function MoviePlayer({ src, poster }: MoviePlayerProps) {
  return (
    <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
      <video
        className="w-full h-full"
        controls
        poster={poster}
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
