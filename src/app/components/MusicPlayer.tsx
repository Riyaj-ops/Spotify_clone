import { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Heart, Repeat, Shuffle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePlayer } from '../contexts/PlayerContext';
import { Slider } from './ui/slider';

export const MusicPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    previousTrack,
    volume,
    setVolume,
    currentTime,
    setCurrentTime
  } = usePlayer();

  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Simulate time progression
  useEffect(() => {
    if (isPlaying && currentTrack) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= currentTrack.duration) {
            nextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, currentTrack, nextTrack, setCurrentTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      setVolume(0.7);
      setIsMuted(false);
    } else {
      setVolume(0);
      setIsMuted(true);
    }
  };

  if (!currentTrack) {
    return null;
  }

  const progressPercentage = (currentTime / currentTrack.duration) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black/95 backdrop-blur-xl border-t border-white/10 z-50">
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
      
      <div className="relative h-full px-4 flex items-center justify-between gap-4">
        {/* Left: Track Info */}
        <div className="flex items-center gap-4 w-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative w-16 h-16 rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="flex-1 min-w-0">
            <motion.h4
              key={currentTrack.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white truncate"
            >
              {currentTrack.title}
            </motion.h4>
            <motion.p
              key={currentTrack.artist}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 }}
              className="text-sm text-white/60 truncate"
            >
              {currentTrack.artist}
            </motion.p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className="text-white/60 hover:text-white transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-[#00ff88] text-[#00ff88]' : ''}`}
            />
          </motion.button>
        </div>

        {/* Center: Controls & Progress */}
        <div className="flex-1 max-w-2xl">
          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white/60 hover:text-white transition-colors"
            >
              <Shuffle className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={previousTrack}
              className="text-white hover:text-[#00ff88] transition-colors"
            >
              <SkipBack className="w-6 h-6 fill-current" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-white hover:bg-[#00ff88] transition-all flex items-center justify-center shadow-lg shadow-[#00ff88]/20"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-black fill-current" />
              ) : (
                <Play className="w-5 h-5 text-black fill-current ml-0.5" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTrack}
              className="text-white hover:text-[#00ff88] transition-colors"
            >
              <SkipForward className="w-6 h-6 fill-current" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white/60 hover:text-white transition-colors"
            >
              <Repeat className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/60 w-10 text-right">
              {formatTime(currentTime)}
            </span>
            <div className="flex-1 group">
              <div className="relative h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-[#00ff88] rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                  initial={{ width: 0 }}
                />
                <input
                  type="range"
                  min="0"
                  max={currentTrack.duration}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
              </div>
            </div>
            <span className="text-xs text-white/60 w-10">
              {formatTime(currentTrack.duration)}
            </span>
          </div>
        </div>

        {/* Right: Volume */}
        <div className="flex items-center gap-3 w-40">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleVolumeToggle}
            className="text-white/60 hover:text-white transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </motion.button>
          <div className="flex-1">
            <Slider
              value={[volume * 100]}
              onValueChange={(values) => {
                setVolume(values[0] / 100);
                setIsMuted(false);
              }}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
