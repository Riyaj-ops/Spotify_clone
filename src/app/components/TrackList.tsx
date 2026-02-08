import { motion } from 'motion/react';
import { Play, Pause, MoreHorizontal, Clock } from 'lucide-react';
import { Track } from '../types';
import { usePlayer } from '../contexts/PlayerContext';

interface TrackListProps {
  tracks: Track[];
  showCover?: boolean;
  showAlbum?: boolean;
}

export const TrackList = ({ tracks, showCover = false, showAlbum = true }: TrackListProps) => {
  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTrackClick = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      playTrack(track, tracks);
    }
  };

  return (
    <div className="space-y-1">
      {/* Header */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-2 text-sm text-white/40 border-b border-white/5">
        <div className="w-8 text-center">#</div>
        <div>Title</div>
        {showAlbum && <div>Album</div>}
        <div className="flex items-center justify-end">
          <Clock className="w-4 h-4" />
        </div>
      </div>

      {/* Tracks */}
      {tracks.map((track, index) => {
        const isCurrentTrack = currentTrack?.id === track.id;
        const isCurrentlyPlaying = isCurrentTrack && isPlaying;

        return (
          <motion.div
            key={track.id}
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            onClick={() => handleTrackClick(track)}
            className={`grid grid-cols-[auto_1fr_1fr_auto] gap-4 px-4 py-3 rounded-lg cursor-pointer group ${
              isCurrentTrack ? 'bg-white/10' : ''
            }`}
          >
            {/* Index / Play Button */}
            <div className="w-8 flex items-center justify-center">
              {isCurrentlyPlaying ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-[#00ff88]"
                >
                  <Pause className="w-4 h-4 fill-current" />
                </motion.div>
              ) : (
                <>
                  <span className={`group-hover:hidden ${isCurrentTrack ? 'text-[#00ff88]' : 'text-white/60'}`}>
                    {index + 1}
                  </span>
                  <Play className="w-4 h-4 text-white hidden group-hover:block fill-current" />
                </>
              )}
            </div>

            {/* Title & Artist */}
            <div className="flex items-center gap-3 min-w-0">
              {showCover && (
                <img
                  src={track.coverUrl}
                  alt={track.title}
                  className="w-10 h-10 rounded object-cover flex-shrink-0"
                />
              )}
              <div className="min-w-0">
                <div className={`truncate ${isCurrentTrack ? 'text-[#00ff88]' : 'text-white'}`}>
                  {track.title}
                </div>
                <div className="text-sm text-white/60 truncate">{track.artist}</div>
              </div>
            </div>

            {/* Album */}
            {showAlbum && (
              <div className="flex items-center text-white/60 text-sm truncate">
                {track.album}
              </div>
            )}

            {/* Duration & More */}
            <div className="flex items-center justify-end gap-4">
              <span className="text-white/60 text-sm">{formatDuration(track.duration)}</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="opacity-0 group-hover:opacity-100 text-white/60 hover:text-white transition-all"
              >
                <MoreHorizontal className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
