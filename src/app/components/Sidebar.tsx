import { Home, Search, Library, Plus, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-64 bg-black border-r border-white/5 flex flex-col h-full">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl tracking-tight">
          <span className="text-white">Stream</span>
          <span className="text-[#00ff88]">Wave</span>
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                    active
                      ? 'bg-white/10 text-[#00ff88]'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className={active ? 'font-medium' : ''}>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Library Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between px-4 mb-3">
            <span className="text-white/40 text-sm uppercase tracking-wider">Playlists</span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white/40 hover:text-white transition-colors"
            >
              <Plus className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="space-y-1">
            <Link to="/playlist/p1">
              <motion.div
                whileHover={{ x: 4 }}
                className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
              >
                Night Drive Essentials
              </motion.div>
            </Link>
            <Link to="/playlist/p2">
              <motion.div
                whileHover={{ x: 4 }}
                className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
              >
                Deep Focus
              </motion.div>
            </Link>
            <Link to="/playlist/p3">
              <motion.div
                whileHover={{ x: 4 }}
                className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
              >
                Bass Explosion
              </motion.div>
            </Link>
            <Link to="/playlist/p-bolly-1">
              <motion.div
                whileHover={{ x: 4 }}
                className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
              >
                Bollywood Romance
              </motion.div>
            </Link>
            <Link to="/playlist/p-mood-3">
              <motion.div
                whileHover={{ x: 4 }}
                className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
              >
                Romantic Bollywood & More
              </motion.div>
            </Link>
            <motion.div
              whileHover={{ x: 4 }}
              className="px-4 py-2 text-white/60 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-[#00ff88] text-[#00ff88]" />
              Liked Songs
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-white/5">
        <div className="text-xs text-white/40 space-y-1">
          <p>Premium Quality</p>
          <p className="text-[#00ff88]">Unlimited Streaming</p>
        </div>
      </div>
    </div>
  );
};
