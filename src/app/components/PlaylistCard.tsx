import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { Playlist } from '../types';
import { usePlayer } from '../contexts/PlayerContext';
import { useNavigate } from 'react-router-dom';

interface PlaylistCardProps {
  playlist: Playlist;
}

export const PlaylistCard = ({ playlist }: PlaylistCardProps) => {
  const { playTrack } = usePlayer();
  const navigate = useNavigate();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist.tracks);
    }
  };

  const handleClick = () => {
    navigate(`/playlist/${playlist.id}`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-4 cursor-pointer transition-all hover:bg-white/10 border border-white/5"
    >
      {/* Playlist Cover */}
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4 shadow-xl">
        <img
          src={playlist.coverUrl}
          alt={playlist.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Play Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlay}
          className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#00ff88] flex items-center justify-center shadow-2xl shadow-[#00ff88]/40 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0"
        >
          <Play className="w-5 h-5 text-black fill-current ml-0.5" />
        </motion.button>
      </div>

      {/* Info */}
      <h3 className="text-white mb-1 truncate">{playlist.title}</h3>
      <p className="text-sm text-white/60 line-clamp-2 min-h-[2.5rem]">
        {playlist.description}
      </p>
    </motion.div>
  );
};
