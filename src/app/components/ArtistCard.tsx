import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Artist } from '../types';
import { useNavigate } from 'react-router-dom';

interface ArtistCardProps {
  artist: Artist;
}

export const ArtistCard = ({ artist }: ArtistCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/artist/${artist.id}`);
  };

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-4 cursor-pointer transition-all hover:bg-white/10 border border-white/5"
    >
      {/* Artist Image */}
      <div className="relative aspect-square rounded-full overflow-hidden mb-4 shadow-xl">
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-1 mb-1">
          <h3 className="text-white truncate">{artist.name}</h3>
          {artist.verified && (
            <CheckCircle2 className="w-4 h-4 text-[#00ff88] fill-current flex-shrink-0" />
          )}
        </div>
        <p className="text-sm text-white/60">Artist</p>
        <p className="text-xs text-white/40 mt-1">
          {formatFollowers(artist.followers)} followers
        </p>
      </div>
    </motion.div>
  );
};
