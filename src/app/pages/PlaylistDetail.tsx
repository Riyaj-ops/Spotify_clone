import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, Clock, MoreHorizontal } from 'lucide-react';
import { playlists } from '../data/mockData';
import { TrackList } from '../components/TrackList';
import { usePlayer } from '../contexts/PlayerContext';

export const PlaylistDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { playTrack } = usePlayer();
  
  const playlist = playlists.find((p) => p.id === id);

  if (!playlist) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-white/60">Playlist not found</p>
      </div>
    );
  }

  const totalDuration = playlist.tracks.reduce((acc, track) => acc + track.duration, 0);
  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);

  const handlePlayAll = () => {
    if (playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist.tracks);
    }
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
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-b from-[#00ff88]/20 to-transparent">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${playlist.coverUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
        </div>

        <div className="relative h-full flex items-end p-8">
          <div className="flex items-end gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-56 h-56 rounded-xl overflow-hidden shadow-2xl"
            >
              <img
                src={playlist.coverUrl}
                alt={playlist.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pb-4"
            >
              <p className="text-sm text-white/80 mb-2 uppercase tracking-wider">Playlist</p>
              <h1 className="text-6xl mb-4 text-white">{playlist.title}</h1>
              <p className="text-white/60 text-lg mb-4 max-w-2xl">{playlist.description}</p>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <span className="text-white">{playlist.creator}</span>
                <span>•</span>
                <span>{formatFollowers(playlist.followers)} followers</span>
                <span>•</span>
                <span>{playlist.tracks.length} songs</span>
                {hours > 0 && (
                  <>
                    <span>•</span>
                    <span>{hours} hr {minutes} min</span>
                  </>
                )}
                {hours === 0 && minutes > 0 && (
                  <>
                    <span>•</span>
                    <span>{minutes} min</span>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Actions & Tracks */}
      <div className="px-8 py-6">
        {/* Action Buttons */}
        <div className="flex items-center gap-6 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePlayAll}
            className="w-14 h-14 rounded-full bg-[#00ff88] flex items-center justify-center shadow-xl shadow-[#00ff88]/40 hover:shadow-2xl hover:shadow-[#00ff88]/60 transition-all"
          >
            <Play className="w-6 h-6 text-black fill-current ml-0.5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-white/60 hover:text-white transition-colors"
          >
            <MoreHorizontal className="w-8 h-8" />
          </motion.button>
        </div>

        {/* Track List */}
        <TrackList tracks={playlist.tracks} showCover />
      </div>
    </div>
  );
};
