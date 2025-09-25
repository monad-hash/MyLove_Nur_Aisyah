import React, { useState, useCallback, useRef, useEffect } from 'react';
import FlipbookPage from './FlipbookPage';
import Navigation from './Navigation';
import { pages } from '../data/pages';

interface FlipbookProps {
  onFirstInteraction: () => void;
}

const Flipbook: React.FC<FlipbookProps> = ({ onFirstInteraction }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [hasInteracted, setHasInteracted] = useState(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleFirstInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      onFirstInteraction();
    }
  }, [hasInteracted, onFirstInteraction]);

  const goToNext = useCallback(() => {
    if (isFlipping || currentPage >= pages.length) return;
    
    handleFirstInteraction();
    setIsFlipping(true);
    setFlipDirection('next');
    
    setTimeout(() => {
      setCurrentPage(prev => Math.min(prev + 1, pages.length));
      setIsFlipping(false);
    }, 350);
  }, [currentPage, isFlipping, handleFirstInteraction]);

  const goToPrev = useCallback(() => {
    if (isFlipping || currentPage <= 1) return;
    
    handleFirstInteraction();
    setIsFlipping(true);
    setFlipDirection('prev');
    
    setTimeout(() => {
      setCurrentPage(prev => Math.max(prev - 1, 1));
      setIsFlipping(false);
    }, 350);
  }, [currentPage, isFlipping, handleFirstInteraction]);

  // Touch event handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const deltaX = touchStartX.current - touchEndX.current;
    const threshold = 50;

    if (Math.abs(deltaX) > threshold) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200">
      <div
        className="relative w-full max-w-md mx-auto h-full"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={handleFirstInteraction}
      >
        {pages.map((page) => (
          <FlipbookPage
            key={page.id}
            page={page}
            isActive={page.id === currentPage}
            isFlipping={isFlipping && page.id === currentPage}
            flipDirection={flipDirection}
          />
        ))}
        
        <Navigation
          currentPage={currentPage}
          totalPages={pages.length}
          onNext={goToNext}
          onPrev={goToPrev}
          isFlipping={isFlipping}
        />
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
        <p className="text-sm text-pink-600 font-medium">
          Made with love • 20th Birthday ✨
        </p>
      </div>
    </div>
  );
};

export default Flipbook;