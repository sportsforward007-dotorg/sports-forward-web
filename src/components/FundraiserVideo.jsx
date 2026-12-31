import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

/**
 * Shared fundraiser video player: 16:9, same rounded corners/width as the event card.
 * Autoplays muted/looping unless the visitor prefers reduced motion, and always exposes
 * an accessible, keyboard-operable play/pause control.
 */
const FundraiserVideo = ({ src, poster, label }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const video = videoRef.current;
    if (!video) return;

    if (!prefersReducedMotion) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            aria-label={label}
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? `Pause: ${label}` : `Play: ${label}`}
            className="absolute bottom-4 right-4 w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default FundraiserVideo;
