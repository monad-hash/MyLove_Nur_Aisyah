import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
  isFlipping: boolean;
}

const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  totalPages,
  onNext,
  onPrev,
  isFlipping
}) => {
  return (
    <>
      {/* Navigation Arrows */}
      {currentPage > 1 && (
        <button
          onClick={onPrev}
          disabled={isFlipping}
          className="fixed left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-lg rounded-full shadow-lg border border-pink-200/30 hover:bg-pink-50 transition-all duration-200 disabled:opacity-50 z-20"
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft size={24} className="text-pink-600" />
        </button>
      )}
      
      {currentPage < totalPages && (
        <button
          onClick={onNext}
          disabled={isFlipping}
          className="fixed right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-lg rounded-full shadow-lg border border-pink-200/30 hover:bg-pink-50 transition-all duration-200 disabled:opacity-50 z-20"
          aria-label="Halaman selanjutnya"
        >
          <ChevronRight size={24} className="text-pink-600" />
        </button>
      )}
      
      {/* Page Indicator */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-lg rounded-full px-4 py-2 shadow-lg border border-pink-200/30">
        <span className="text-sm font-medium text-pink-600">
          {currentPage} / {totalPages}
        </span>
      </div>
    </>
  );
};

export default Navigation;