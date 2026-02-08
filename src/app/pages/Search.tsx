import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, X } from 'lucide-react';
import { AlbumCard } from '../components/AlbumCard';
import { PlaylistCard } from '../components/PlaylistCard';
import { ArtistCard } from '../components/ArtistCard';
import { TrackList } from '../components/TrackList';
import { albums, playlists, artists, tracks } from '../data/mockData';

export const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'tracks' | 'albums' | 'artists' | 'playlists'>('all');

  const genres = [
    { name: 'Electronic', color: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/30' },
    { name: 'Techno', color: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/30' },
    { name: 'Ambient', color: 'from-green-500/20 to-teal-500/20', border: 'border-green-500/30' },
    { name: 'Bass Music', color: 'from-red-500/20 to-orange-500/20', border: 'border-red-500/30' },
    { name: 'Bollywood', color: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/30' },
    { name: 'Hindi', color: 'from-rose-500/20 to-red-500/20', border: 'border-rose-500/30' },
    { name: 'Tamil', color: 'from-emerald-500/20 to-green-600/20', border: 'border-emerald-500/30' },
    { name: 'Marathi', color: 'from-orange-500/20 to-amber-600/20', border: 'border-orange-400/30' },
    { name: 'Punjabi', color: 'from-yellow-500/20 to-orange-500/20', border: 'border-yellow-500/30' },
    { name: 'Romantic', color: 'from-pink-500/20 to-rose-600/20', border: 'border-pink-500/30' },
    { name: 'Chill', color: 'from-cyan-500/20 to-blue-600/20', border: 'border-cyan-500/30' },
    { name: 'Party', color: 'from-fuchsia-500/20 to-purple-600/20', border: 'border-fuchsia-500/30' }
  ];

  const filteredTracks = searchQuery
    ? tracks.filter(
        (track) =>
          track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.language?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.mood?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (searchQuery.toLowerCase().includes('bollywood') && track.isBollywood)
      )
    : [];

  const filteredAlbums = searchQuery
    ? albums.filter(
        (album) =>
          album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          album.artist.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredArtists = searchQuery
    ? artists.filter((artist) =>
        artist.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredPlaylists = searchQuery
    ? playlists.filter((playlist) =>
        playlist.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const hasResults =
    filteredTracks.length > 0 ||
    filteredAlbums.length > 0 ||
    filteredArtists.length > 0 ||
    filteredPlaylists.length > 0;

  const tabs = [
    { id: 'all' as const, label: 'All' },
    { id: 'tracks' as const, label: 'Tracks' },
    { id: 'albums' as const, label: 'Albums' },
    { id: 'artists' as const, label: 'Artists' },
    { id: 'playlists' as const, label: 'Playlists' }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      <div className="px-8 py-6">
        {/* Search Bar */}
        <div className="max-w-2xl mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="What do you want to listen to?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#00ff88]/50 focus:border-[#00ff88]/50 transition-all"
            />
            {searchQuery && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
          </motion.div>
        </div>

        {/* Search Results */}
        <AnimatePresence mode="wait">
          {searchQuery ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {hasResults ? (
                <div className="space-y-8">
                  {/* Tabs */}
                  <div className="flex gap-2 border-b border-white/10 pb-4">
                    {tabs.map((tab) => (
                      <motion.button
                        key={tab.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-2 rounded-full transition-all ${
                          activeTab === tab.id
                            ? 'bg-white/20 text-white'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {tab.label}
                      </motion.button>
                    ))}
                  </div>

                  {/* Results by category */}
                  {(activeTab === 'all' || activeTab === 'tracks') && filteredTracks.length > 0 && (
                    <section>
                      <h2 className="text-2xl text-white mb-4">Tracks</h2>
                      <TrackList tracks={filteredTracks.slice(0, activeTab === 'all' ? 5 : undefined)} showCover />
                    </section>
                  )}

                  {(activeTab === 'all' || activeTab === 'artists') && filteredArtists.length > 0 && (
                    <section>
                      <h2 className="text-2xl text-white mb-4">Artists</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                        {filteredArtists.slice(0, activeTab === 'all' ? 6 : undefined).map((artist) => (
                          <ArtistCard key={artist.id} artist={artist} />
                        ))}
                      </div>
                    </section>
                  )}

                  {(activeTab === 'all' || activeTab === 'albums') && filteredAlbums.length > 0 && (
                    <section>
                      <h2 className="text-2xl text-white mb-4">Albums</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {filteredAlbums.slice(0, activeTab === 'all' ? 5 : undefined).map((album) => (
                          <AlbumCard key={album.id} album={album} />
                        ))}
                      </div>
                    </section>
                  )}

                  {(activeTab === 'all' || activeTab === 'playlists') && filteredPlaylists.length > 0 && (
                    <section>
                      <h2 className="text-2xl text-white mb-4">Playlists</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {filteredPlaylists.slice(0, activeTab === 'all' ? 5 : undefined).map((playlist) => (
                          <PlaylistCard key={playlist.id} playlist={playlist} />
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-white/40 text-lg">No results found for "{searchQuery}"</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h2 className="text-2xl text-white mb-6">Browse All</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {genres.map((genre, index) => (
                  <motion.div
                    key={genre.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className={`relative h-40 rounded-xl bg-gradient-to-br ${genre.color} border ${genre.border} backdrop-blur-sm cursor-pointer overflow-hidden group`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
                    <div className="relative h-full p-6 flex items-end">
                      <h3 className="text-white text-2xl">{genre.name}</h3>
                    </div>
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
