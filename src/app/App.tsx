import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PlayerProvider } from './contexts/PlayerContext';
import { Sidebar } from './components/Sidebar';
import { MusicPlayer } from './components/MusicPlayer';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Library } from './pages/Library';
import { ArtistProfile } from './pages/ArtistProfile';
import { PlaylistDetail } from './pages/PlaylistDetail';
import { AlbumDetail } from './pages/AlbumDetail';

export default function App() {
  return (
    <PlayerProvider>
      <BrowserRouter>
        <div className="h-screen w-screen bg-black flex overflow-hidden">
          <Sidebar />
          
          <main className="flex-1 flex flex-col relative">
            {/* Gradient Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00ff88]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<Library />} />
              <Route path="/artist/:id" element={<ArtistProfile />} />
              <Route path="/playlist/:id" element={<PlaylistDetail />} />
              <Route path="/album/:id" element={<AlbumDetail />} />
            </Routes>
          </main>

          <MusicPlayer />
        </div>
      </BrowserRouter>
    </PlayerProvider>
  );
}