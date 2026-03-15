import { useState, useEffect, useCallback } from 'react';

interface PhotoGalleryProps {
  photos: string[];
  startIndex: number;
  onClose: () => void;
}

export default function PhotoGallery({ photos, startIndex, onClose }: PhotoGalleryProps) {
  const [current, setCurrent] = useState(startIndex);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? photos.length - 1 : c - 1));
  }, [photos.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c === photos.length - 1 ? 0 : c + 1));
  }, [photos.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return (
    <div className="gallery-overlay" onClick={onClose}>
      <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="gallery-close" onClick={onClose} aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" />
          </svg>
        </button>

        {/* Main image */}
        <div className="gallery-image-container">
          <img
            src={photos[current]}
            alt={`Photo ${current + 1}`}
            className="gallery-main-image"
          />
        </div>

        {/* Navigation arrows */}
        <button className="gallery-arrow gallery-arrow-left" onClick={prev} aria-label="Previous">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button className="gallery-arrow gallery-arrow-right" onClick={next} aria-label="Next">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Counter */}
        <div className="gallery-counter">
          {current + 1} / {photos.length}
        </div>

        {/* Thumbnails */}
        <div className="gallery-thumbnails">
          {photos.map((photo, i) => (
            <button
              key={i}
              className={`gallery-thumb ${i === current ? 'gallery-thumb-active' : ''}`}
              onClick={() => setCurrent(i)}
            >
              <img src={photo} alt={`Thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
