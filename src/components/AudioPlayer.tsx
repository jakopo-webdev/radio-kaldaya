import { useAudio } from '../contexts/AudioContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, Mic } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AudioPlayer() {
  const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, currentTime, duration, seek, volume, setVolume, isPlayerVisible } = useAudio();
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  if (!isPlayerVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-[#FF6B00]/30 z-50" style={{ boxShadow: '0 -4px 20px rgba(255, 107, 0, 0.2)' }}>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B00] to-[#FF0033] rounded-md flex items-center justify-center flex-shrink-0">
              <Mic className="w-6 h-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="font-medium text-gray-50 truncate">{currentTrack?.title || 'Radio Kaldaya'}</div>
              <div className="text-sm text-gray-400 truncate">{currentTrack?.artist || 'In diretta'}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevTrack}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF0033] flex items-center justify-center hover:shadow-[0_0_20px_rgba(255,0,51,0.6)] transition-all"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white ml-0.5" />
              )}
            </button>
            <button
              onClick={nextTrack}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-3 flex-1">
            <span className="text-xs text-gray-400 w-10 text-right">{formatTime(currentTime)}</span>
            <div className="flex-1 relative group">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-gray-700 rounded-full appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #FF6B00 0%, #FF6B00 ${(currentTime / duration) * 100}%, #374151 ${(currentTime / duration) * 100}%, #374151 100%)`,
                }}
              />
            </div>
            <span className="text-xs text-gray-400 w-10">{formatTime(duration)}</span>
          </div>

          <div className="relative flex items-center gap-2">
            <button
              onClick={() => setShowVolumeSlider(!showVolumeSlider)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Volume2 className="w-5 h-5" />
            </button>
            {showVolumeSlider && (
              <div className="absolute bottom-full right-0 mb-2 bg-black/90 backdrop-blur-md p-3 rounded-lg border border-[#FF6B00]/30">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-24 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #FF6B00 0%, #FF6B00 ${volume * 100}%, #374151 ${volume * 100}%, #374151 100%)`,
                  }}
                />
              </div>
            )}
            <button className="text-[#FF0033] hover:text-[#FF1744] transition-colors">
              <Mic className="w-5 h-5" style={{ filter: 'drop-shadow(0 0 4px #FF0033)' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
