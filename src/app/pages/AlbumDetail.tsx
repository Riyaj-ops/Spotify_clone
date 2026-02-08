import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, Clock, MoreHorizontal } from 'lucide-react';
import { albums } from '../data/mockData';
import { TrackList } from '../components/TrackList';
import { usePlayer } from '../contexts/PlayerContext';

export const AlbumDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { playTrack } = usePlayer();
  
  const album = albums.find((a) => a.id === id);

  if (!album) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-white/60">Album not found</p>
      </div>
    );
  }

  const totalDuration = album.tracks.reduce((acc, track) => acc + track.duration, 0);
  const minutes = Math.floor(totalDuration / 60);

  const handlePlayAll = () => {
    if (album.tracks.length > 0) {
      playTrack(album.tracks[0], album.tracks);
    }
  };

  const handleArtistClick = () => {
    navigate(`/artist/${album.artistId}`);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-b from-purple-500/20 to-transparent">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${album.coverUrl})` }}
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
                src={album.coverUrl}
                alt={album.title}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pb-4"
            >
              <p className="text-sm text-white/80 mb-2 uppercase tracking-wider">Album</p>
              <h1 className="text-6xl mb-4 text-white">{album.title}</h1>
              <div className="flex items-center gap-2 text-lg">
                <button
                  onClick={handleArtistClick}
                  className="text-white hover:text-[#00ff88] transition-colors"
                >
                  {album.artist}
                </button>
                <span className="text-white/60">•</span>
                <span className="text-white/60">{album.year}</span>
                <span className="text-white/60">•</span>
                <span className="text-white/60">{album.tracks.length} songs</span>
                <span className="text-white/60">•</span>
                <span className="text-white/60">{minutes} min</span>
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
        <TrackList tracks={album.tracks} showAlbum={false} />
      </div>
    </div>
  );
};
