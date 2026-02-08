import { motion } from 'motion/react';
import { AlbumCard } from '../components/AlbumCard';
import { PlaylistCard } from '../components/PlaylistCard';
import { ArtistCard } from '../components/ArtistCard';
import { albums, playlists, artists, moodPlaylists, languagePlaylists, bollywoodPlaylists, featuredBollywoodPlaylist } from '../data/mockData';
import { ChevronRight, Music, Globe, Sparkles } from 'lucide-react';

export const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Hero Section */}
      <div className="relative h-80 bg-gradient-to-b from-[#00ff88]/20 to-transparent">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="relative h-full flex items-end p-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#00ff88] mb-2">Featured Playlist</p>
            <h1 className="text-6xl mb-4 text-white">Night Drive Essentials</h1>
            <p className="text-white/60 text-lg">Your perfect soundtrack for late night cruising</p>
          </motion.div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-8 py-6 space-y-12">
        {/* Bollywood & Indian */}
        {featuredBollywoodPlaylist && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <Sparkles className="w-7 h-7 text-amber-400" />
                <h2 className="text-2xl text-white">Bollywood & Indian</h2>
              </motion.div>
              <motion.button
                whileHover={{ x: 4 }}
                className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
              >
                <span className="text-sm">See all</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            >
              {bollywoodPlaylists.map((playlist) => (
                <motion.div key={playlist.id} variants={itemVariants}>
                  <PlaylistCard playlist={playlist} />
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* Browse by mood */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <Music className="w-7 h-7 text-[#00ff88]" />
              <h2 className="text-2xl text-white">Browse by mood</h2>
            </motion.div>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="text-sm">See all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {moodPlaylists.map((playlist) => (
              <motion.div key={playlist.id} variants={itemVariants}>
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Songs by language */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <Globe className="w-7 h-7 text-blue-400" />
              <h2 className="text-2xl text-white">Songs by language</h2>
            </motion.div>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="text-sm">See all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {languagePlaylists.map((playlist) => (
              <motion.div key={playlist.id} variants={itemVariants}>
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Recently Played */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl text-white"
            >
              Recently Played
            </motion.h2>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="text-sm">See all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {albums.slice(0, 5).map((album) => (
              <motion.div key={album.id} variants={itemVariants}>
                <AlbumCard album={album} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Your Playlists */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl text-white"
            >
              Made For You
            </motion.h2>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="text-sm">See all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {playlists.map((playlist) => (
              <motion.div key={playlist.id} variants={itemVariants}>
                <PlaylistCard playlist={playlist} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Top Artists */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl text-white"
            >
              Top Artists
            </motion.h2>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
            >
              <span className="text-sm">See all</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
          >
            {artists.map((artist) => (
              <motion.div key={artist.id} variants={itemVariants}>
                <ArtistCard artist={artist} />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* New Releases */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl text-white"
            >
              New Releases
            </motion.h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {albums.slice(0, 5).reverse().map((album) => (
              <motion.div key={album.id} variants={itemVariants}>
                <AlbumCard album={album} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
};
