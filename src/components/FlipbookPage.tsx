import React, { useState } from 'react';
import { Page } from '../types';

interface FlipbookPageProps {
  page: Page;
  isActive: boolean;
  isFlipping: boolean;
  flipDirection: 'next' | 'prev';
}

const FlipbookPage: React.FC<FlipbookPageProps> = ({
  page,
  isActive,
  isFlipping,
  flipDirection
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const getFlipTransform = () => {
    if (!isFlipping) return '';
    
    if (flipDirection === 'next') {
      return 'rotateY(-180deg)';
    } else {
      return 'rotateY(180deg)';
    }
  };

  return (
    <div
      className={`absolute inset-0 w-full h-full transition-transform duration-700 ease-in-out ${
        isActive ? 'z-10' : 'z-0'
      }`}
      style={{
        transform: getFlipTransform(),
        transformOrigin: flipDirection === 'next' ? 'left center' : 'right center',
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="w-full h-full bg-gradient-to-br from-pink-50 to-pink-100 rounded-3xl shadow-2xl overflow-hidden border border-pink-200/30">
        {page.type === 'cover' ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
            {/* Background */}
            <div className="absolute inset-0">
              <img
                src="/assets/background.jpg"
                alt="Background"
                className="w-full h-full object-cover opacity-20"
                loading="lazy"
              />
            </div>
            
            {/* Logo */}
            <div className="absolute top-6 left-6 z-10">
              <img
                src="/assets/icon.gif"
                alt="Logo"
                className="w-12 h-12 rounded-full shadow-lg border-2 border-white"
                loading="eager"
              />
            </div>
            
            {/* Video */}
            <div className="relative z-10 mb-8">
              <div className="relative w-64 aspect-[3/4] mx-auto">
                <video
                  src={page.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white"
                  onLoadedData={() => setVideoLoaded(true)}
                />
                {!videoLoaded && (
                  <div className="absolute inset-0 bg-pink-200 rounded-2xl animate-pulse" />
                )}
              </div>
            </div>
            
            {/* Title */}
            <h1 className="relative z-10 text-2xl md:text-3xl font-bold text-pink-600 text-center leading-tight">
              {page.title}
            </h1>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 space-y-6">
            {/* Photo */}
            <div className="relative w-72 aspect-[3/4] mx-auto">
              <img
                src={page.image}
                alt={`Foto ${page.id}`}
                className="w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white"
                loading="lazy"
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-pink-200 rounded-2xl animate-pulse" />
              )}
            </div>
            
            {/* Caption */}
            <div className="max-w-sm text-center">
              <p className="text-lg font-medium text-gray-700 leading-relaxed">
                "{page.caption}"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlipbookPage;