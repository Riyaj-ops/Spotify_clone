import { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Disc, User, ListMusic } from 'lucide-react';
import { AlbumCard } from '../components/AlbumCard';
import { PlaylistCard } from '../components/PlaylistCard';
import { ArtistCard } from '../components/ArtistCard';
import { albums, playlists, artists } from '../data/mockData';

export const Library = () => {
  const [activeTab, setActiveTab] = useState<'playlists' | 'albums' | 'artists'>('playlists');

  const tabs = [
    { id: 'playlists' as const, label: 'Playlists', icon: ListMusic },
    { id: 'albums' as const, label: 'Albums', icon: Disc },
    { id: 'artists' as const, label: 'Artists', icon: User }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      <div className="px-8 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl text-white mb-2">Your Library</h1>
          <p className="text-white/60">Your collection of music, all in one place</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-white/10 pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'playlists' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {playlists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          )}

          {activeTab === 'albums' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {albums.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </div>
          )}

          {activeTab === 'artists' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
              {artists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
          >
            <Music className="w-8 h-8 text-[#00ff88] mb-4" />
            <h3 className="text-3xl text-white mb-2">{playlists.length}</h3>
            <p className="text-white/60">Playlists</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
          >
            <Disc className="w-8 h-8 text-[#00ff88] mb-4" />
            <h3 className="text-3xl text-white mb-2">{albums.length}</h3>
            <p className="text-white/60">Albums</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
          >
            <User className="w-8 h-8 text-[#00ff88] mb-4" />
            <h3 className="text-3xl text-white mb-2">{artists.length}</h3>
            <p className="text-white/60">Artists</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
