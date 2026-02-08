import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Play, Shuffle } from 'lucide-react';
import { artists, tracks, albums } from '../data/mockData';
import { TrackList } from '../components/TrackList';
import { AlbumCard } from '../components/AlbumCard';
import { usePlayer } from '../contexts/PlayerContext';

export const ArtistProfile = () => {
  const { id } = useParams<{ id: string }>();
  const { playTrack } = usePlayer();
  
  const artist = artists.find((a) => a.id === id);
  const artistTracks = tracks.filter((t) => t.artistId === id);
  const artistAlbums = albums.filter((a) => a.artistId === id);

  if (!artist) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-white/60">Artist not found</p>
      </div>
    );
  }

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count.toString();
  };

  const handlePlayAll = () => {
    if (artistTracks.length > 0) {
      playTrack(artistTracks[0], artistTracks);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Hero Section with Artist Image */}
      <div className="relative h-96">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${artist.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        </div>

        <div className="relative h-full flex items-end p-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-end gap-6"
          >
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white/10">
              <img
                src={artist.imageUrl}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="pb-4">
              {artist.verified && (
                <div className="flex items-center gap-2 text-[#00ff88] mb-2">
                  <CheckCircle2 className="w-5 h-5 fill-current" />
                  <span className="text-sm">Verified Artist</span>
                </div>
              )}
              <h1 className="text-7xl mb-4 text-white">{artist.name}</h1>
              <p className="text-white/60 text-lg mb-2">
                {formatFollowers(artist.followers)} monthly listeners
              </p>
              <div className="flex gap-2 flex-wrap">
                {artist.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/80 border border-white/10"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-8">
        {/* Action Buttons */}
        <div className="flex items-center gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePlayAll}
            className="w-14 h-14 rounded-full bg-[#00ff88] flex items-center justify-center shadow-xl shadow-[#00ff88]/40 hover:shadow-2xl hover:shadow-[#00ff88]/60 transition-all"
          >
            <Play className="w-6 h-6 text-black fill-current ml-0.5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all flex items-center gap-2"
          >
            <Shuffle className="w-5 h-5" />
            Shuffle
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all"
          >
            Follow
          </motion.button>
        </div>

        {/* About */}
        <section className="mb-12">
          <h2 className="text-2xl text-white mb-4">About</h2>
          <p className="text-white/60 text-lg max-w-3xl">{artist.bio}</p>
        </section>

        {/* Popular Tracks */}
        <section className="mb-12">
          <h2 className="text-2xl text-white mb-6">Popular</h2>
          <TrackList tracks={artistTracks.slice(0, 5)} showAlbum />
        </section>

        {/* Discography */}
        {artistAlbums.length > 0 && (
          <section>
            <h2 className="text-2xl text-white mb-6">Discography</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {artistAlbums.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
