import React, { useState, useEffect } from 'react';
import Modal from './components/Modal';
import Flipbook from './components/Flipbook';
import AudioPlayer from './components/AudioPlayer';
import Sparkles from './components/Sparkles';

function App() {
  const [showModal, setShowModal] = useState(true);
  const [audioShouldPlay, setAudioShouldPlay] = useState(false);

  // Preload critical assets
  useEffect(() => {
    const preloadAssets = () => {
      // Preload background image
      const bgImg = new Image();
      bgImg.src = '/assets/background.jpg';
      
      // Preload icon
      const iconImg = new Image();
      iconImg.src = '/assets/icon.gif';
      
      // Preload audio
      const audio = new Audio('/assets/sound.mp3');
      audio.preload = 'auto';
      
      // Preload video
      const video = document.createElement('video');
      video.src = '/assets/video.mp4';
      video.preload = 'auto';
    };

    preloadAssets();
  }, []);

  const handleCloseModal = () => {
    setShowModal(false);
    setAudioShouldPlay(true);
  };

  const handleFirstInteraction = () => {
    setAudioShouldPlay(true);
  };

  return (
    <div className="relative min-h-screen font-['Plus_Jakarta_Sans',system-ui,sans-serif]">
      {/* Sparkles Background */}
      <Sparkles />
      
      {/* Modal */}
      <Modal isOpen={showModal} onClose={handleCloseModal} />
      
      {/* Main Flipbook */}
      <Flipbook onFirstInteraction={handleFirstInteraction} />
      
      {/* Audio Player */}
      <AudioPlayer 
        shouldPlay={audioShouldPlay} 
        audioSrc="/assets/sound.mp3" 
      />
    </div>
  );
}

export default App;