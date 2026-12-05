import { useState } from 'react';

interface VideoEmbedProps {
  embedUrl: string;
  title: string;
  posterSrc: string;
  posterAlt: string;
  posterWidth: number;
  posterHeight: number;
  playLabel: string;
}

export function VideoEmbed({
  embedUrl,
  title,
  posterSrc,
  posterAlt,
  posterWidth,
  posterHeight,
  playLabel,
}: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={`video-embed${isPlaying ? ' is-playing' : ''}`}>
      <div className="video-embed-poster">
        <picture className="photo">
          <img
            src={posterSrc}
            alt={posterAlt}
            loading="lazy"
            decoding="async"
            fetchPriority="auto"
            style={{ aspectRatio: '16 / 9' }}
            data-image="constrained"
            data-image-fit="cover"
            data-image-pos="center"
            width={posterWidth}
            height={posterHeight}
          />
        </picture>
      </div>
      <button
        className="video-embed-play"
        type="button"
        aria-label={playLabel}
        onClick={() => setIsPlaying(true)}
      >
        <svg viewBox="0 0 96 96" width="80" height="80" aria-hidden="true">
          <circle
            cx="48"
            cy="48"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M39 30l26 18-26 18z" fill="currentColor" />
        </svg>
      </button>
      {isPlaying && (
        <iframe
          src={embedUrl}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="eager"
        />
      )}
    </div>
  );
}
