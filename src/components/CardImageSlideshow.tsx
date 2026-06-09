/*
 * Copyright Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

interface CardImageSlideshowProps {
  primaryImage: string;
  secondaryImage?: string;
  alt: string;
  brightnessClass?: string;
}

export function CardImageSlideshow({
  primaryImage,
  secondaryImage,
  alt,
  brightnessClass = 'brightness-[0.9]',
}: CardImageSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!secondaryImage) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4500); // Elegant 4.5 seconds cross-fade cycle
    return () => clearInterval(interval);
  }, [secondaryImage]);

  const images = secondaryImage ? [primaryImage, secondaryImage] : [primaryImage];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Primary Image Layer */}
      <img
        src={primaryImage}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-110 ${brightnessClass} ${
          currentIndex === 0 ? 'opacity-100' : 'opacity-0'
        }`}
        referrerPolicy="no-referrer"
      />

      {/* Secondary Image Layer */}
      {secondaryImage && (
        <img
          src={secondaryImage}
          alt={`${alt} Alternate View`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-110 ${brightnessClass} ${
            currentIndex === 1 ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy="no-referrer"
        />
      )}

      {/* Touch-safe dot selectors positioned nicely on top of the image */}
      {secondaryImage && (
        <div className="absolute bottom-4 right-4 z-20 flex gap-1.5 bg-black/40 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/10 group-hover:border-cafe-gold/20 transition-colors duration-300">
          {images.map((_img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // Stop click from bubbling and launching the modal
                setCurrentIndex(idx);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx
                  ? 'bg-cafe-gold scale-125 shadow-[0_0_8px_rgba(212,175,55,0.6)]'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`View image version ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
