import React, { useRef, useEffect, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface AudioPlayerProps {
  shouldPlay: boolean;
  audioSrc: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ shouldPlay, audioSrc }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.2);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.loop = true;

    if (shouldPlay && !isPlaying) {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(console.error);
    }
  }, [shouldPlay, volume, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-3 border border-pink-200/30">
      <audio ref={audioRef} src={audioSrc} preload="auto" />
      
      <div className="flex items-center space-x-3">
        <button
          onClick={togglePlay}
          className="p-2 rounded-xl bg-pink-100 hover:bg-pink-200 transition-colors duration-200"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause size={16} className="text-pink-600" />
          ) : (
            <Play size={16} className="text-pink-600" />
          )}
        </button>
        
        <button
          onClick={toggleMute}
          className="p-2 rounded-xl bg-pink-100 hover:bg-pink-200 transition-colors duration-200"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX size={16} className="text-pink-600" />
          ) : (
            <Volume2 size={16} className="text-pink-600" />
          )}
        </button>
        
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
          className="w-16 accent-pink-400"
        />
      </div>
    </div>
  );
};

export default AudioPlayer;