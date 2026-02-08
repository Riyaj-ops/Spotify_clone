import { Track, Album, Artist, Playlist } from '../types';

// Shared cover URLs for Indian/Bollywood aesthetic
const bollywoodCover = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400';
const romanticCover = 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400';
const partyCover = 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400';
const chillCover = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400';

export const artists: Artist[] = [
  {
    id: '1',
    name: 'Nova Waves',
    imageUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    followers: 2456789,
    verified: true,
    genres: ['Electronic', 'Future Bass', 'Synthwave'],
    bio: 'Pioneering the future of electronic music with ethereal soundscapes and pulsing beats.'
  },
  {
    id: '2',
    name: 'Echo Circuit',
    imageUrl: 'https://images.unsplash.com/photo-1692176548571-86138128e36c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBkanxlbnwxfHx8fDE3NzA0Njc5ODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    followers: 1823456,
    verified: true,
    genres: ['Techno', 'Deep House', 'Minimal'],
    bio: 'Dark, hypnotic techno from the underground. Taking you on a journey through sound.'
  },
  {
    id: '3',
    name: 'Lunar Dreams',
    imageUrl: 'https://images.unsplash.com/photo-1646500366920-b4c5ce29237d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpY2lhbiUyMGhlYWRwaG9uZXMlMjBzdHVkaW98ZW58MXx8fHwxNzcwNDg5NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    followers: 3201567,
    verified: true,
    genres: ['Ambient', 'Chillwave', 'Lo-fi'],
    bio: 'Creating dreamy soundscapes for late night contemplation and cosmic exploration.'
  },
  {
    id: '4',
    name: 'Cyber Pulse',
    imageUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    followers: 1567234,
    verified: true,
    genres: ['Dubstep', 'Bass Music', 'EDM'],
    bio: 'Heavy bass, intricate rhythms, and futuristic sound design for the next generation.'
  },
  // Bollywood & Indian artists
  { id: '5', name: 'A.R. Rahman', imageUrl: bollywoodCover, followers: 8450000, verified: true, genres: ['Bollywood', 'Indian Classical', 'World'], bio: 'Oscar-winning composer. The Mozart of Madras.' },
  { id: '6', name: 'Arijit Singh', imageUrl: romanticCover, followers: 12200000, verified: true, genres: ['Bollywood', 'Romantic', 'Hindi'], bio: 'Voice of romance in Bollywood.' },
  { id: '7', name: 'Shreya Ghoshal', imageUrl: bollywoodCover, followers: 6780000, verified: true, genres: ['Bollywood', 'Playback', 'Hindi'], bio: 'Queen of Indian playback singing.' },
  { id: '8', name: 'Dhanush', imageUrl: partyCover, followers: 5340000, verified: true, genres: ['Tamil', 'Kollywood', 'Playback'], bio: 'Tamil cinema superstar and singer.' },
  { id: '9', name: 'Ajay-Atul', imageUrl: chillCover, followers: 2890000, verified: true, genres: ['Marathi', 'Bollywood', 'Composer'], bio: 'Marathi and Bollywood music directors.' },
  { id: '10', name: 'Diljit Dosanjh', imageUrl: partyCover, followers: 4560000, verified: true, genres: ['Punjabi', 'Bollywood', 'Bhangra'], bio: 'Punjabi and Bollywood star.' },
  { id: '11', name: 'S.P. Balasubrahmanyam', imageUrl: bollywoodCover, followers: 5120000, verified: true, genres: ['Telugu', 'Tamil', 'Hindi'], bio: 'Legendary Indian playback singer.' },
  { id: '12', name: 'Amit Trivedi', imageUrl: chillCover, followers: 1980000, verified: true, genres: ['Bollywood', 'Indie', 'Hindi'], bio: 'Bollywood composer and songwriter.' }
];

export const tracks: Track[] = [
  // Nova Waves tracks
  {
    id: 't1',
    title: 'Neon Horizons',
    artist: 'Nova Waves',
    artistId: '1',
    album: 'Digital Dreams',
    albumId: 'a1',
    duration: 245,
    coverUrl: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDQ3MzgxNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't2',
    title: 'Synthetic Hearts',
    artist: 'Nova Waves',
    artistId: '1',
    album: 'Digital Dreams',
    albumId: 'a1',
    duration: 198,
    coverUrl: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDQ3MzgxNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't3',
    title: 'Crystal Waves',
    artist: 'Nova Waves',
    artistId: '1',
    album: 'Digital Dreams',
    albumId: 'a1',
    duration: 212,
    coverUrl: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDQ3MzgxNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  // Echo Circuit tracks
  {
    id: 't4',
    title: 'Midnight Protocol',
    artist: 'Echo Circuit',
    artistId: '2',
    album: 'Underground',
    albumId: 'a2',
    duration: 322,
    coverUrl: 'https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't5',
    title: 'Dark Matter',
    artist: 'Echo Circuit',
    artistId: '2',
    album: 'Underground',
    albumId: 'a2',
    duration: 289,
    coverUrl: 'https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't6',
    title: 'Resonance',
    artist: 'Echo Circuit',
    artistId: '2',
    album: 'Underground',
    albumId: 'a2',
    duration: 256,
    coverUrl: 'https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  // Lunar Dreams tracks
  {
    id: 't7',
    title: 'Starlight Serenade',
    artist: 'Lunar Dreams',
    artistId: '3',
    album: 'Cosmic Voyage',
    albumId: 'a3',
    duration: 267,
    coverUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't8',
    title: 'Nebula Nights',
    artist: 'Lunar Dreams',
    artistId: '3',
    album: 'Cosmic Voyage',
    albumId: 'a3',
    duration: 234,
    coverUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't9',
    title: 'Gravity Well',
    artist: 'Lunar Dreams',
    artistId: '3',
    album: 'Cosmic Voyage',
    albumId: 'a3',
    duration: 298,
    coverUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  // Cyber Pulse tracks
  {
    id: 't10',
    title: 'Bass Reactor',
    artist: 'Cyber Pulse',
    artistId: '4',
    album: 'Future Shock',
    albumId: 'a4',
    duration: 201,
    coverUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't11',
    title: 'Digital Warfare',
    artist: 'Cyber Pulse',
    artistId: '4',
    album: 'Future Shock',
    albumId: 'a4',
    duration: 187,
    coverUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 't12',
    title: 'Voltage Drop',
    artist: 'Cyber Pulse',
    artistId: '4',
    album: 'Future Shock',
    albumId: 'a4',
    duration: 223,
    coverUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  // Hindi / Bollywood
  { id: 't13', title: 'Tum Hi Ho', artist: 'Arijit Singh', artistId: '6', album: 'Aashiqui 2', albumId: 'a5', duration: 274, coverUrl: romanticCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  { id: 't14', title: 'Channa Mereya', artist: 'Arijit Singh', artistId: '6', album: 'Ae Dil Hai Mushkil', albumId: 'a6', duration: 282, coverUrl: romanticCover, language: 'Hindi', mood: 'Sad', isBollywood: true },
  { id: 't15', title: 'Kesariya', artist: 'Arijit Singh', artistId: '6', album: 'Brahmastra', albumId: 'a7', duration: 244, coverUrl: bollywoodCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  { id: 't16', title: 'Jai Ho', artist: 'A.R. Rahman', artistId: '5', album: 'Slumdog Millionaire', albumId: 'a8', duration: 321, coverUrl: partyCover, language: 'Hindi', mood: 'Energetic', isBollywood: true },
  { id: 't17', title: 'Kun Faya Kun', artist: 'A.R. Rahman', artistId: '5', album: 'Rockstar', albumId: 'a9', duration: 412, coverUrl: chillCover, language: 'Hindi', mood: 'Peaceful', isBollywood: true },
  { id: 't18', title: 'Agar Tum Saath Ho', artist: 'Alka Yagnik, Arijit Singh', artistId: '6', album: 'Tamasha', albumId: 'a10', duration: 336, coverUrl: romanticCover, language: 'Hindi', mood: 'Melancholic', isBollywood: true },
  { id: 't19', title: 'Raabta', artist: 'Arijit Singh', artistId: '6', album: 'Agent Vinod', albumId: 'a11', duration: 219, coverUrl: romanticCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  { id: 't20', title: 'Deewani Mastani', artist: 'Shreya Ghoshal', artistId: '7', album: 'Bajirao Mastani', albumId: 'a12', duration: 298, coverUrl: bollywoodCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  { id: 't21', title: 'Suraj Hua Maddham', artist: 'Alka Yagnik, Sonu Nigam', artistId: '7', album: 'Kabhi Khushi Kabhie Gham', albumId: 'a13', duration: 412, coverUrl: romanticCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  { id: 't22', title: 'Galliyan', artist: 'Ankit Tiwari', artistId: '6', album: 'Ek Villain', albumId: 'a14', duration: 318, coverUrl: romanticCover, language: 'Hindi', mood: 'Romantic', isBollywood: true },
  // Tamil
  { id: 't23', title: 'Why This Kolaveri Di', artist: 'Dhanush', artistId: '8', album: '3', albumId: 'a15', duration: 234, coverUrl: partyCover, language: 'Tamil', mood: 'Happy', isBollywood: false },
  { id: 't24', title: 'Kannamma', artist: 'Dhanush', artistId: '8', album: 'Asuran', albumId: 'a16', duration: 267, coverUrl: chillCover, language: 'Tamil', mood: 'Peaceful', isBollywood: false },
  { id: 't25', title: 'Pogatha Yennavittu', artist: 'Dhanush', artistId: '8', album: 'Karnan', albumId: 'a17', duration: 245, coverUrl: partyCover, language: 'Tamil', mood: 'Energetic', isBollywood: false },
  { id: 't26', title: 'Naan Pizhai', artist: 'A.R. Rahman', artistId: '5', album: 'Kaaviya Thalaivan', albumId: 'a18', duration: 312, coverUrl: romanticCover, language: 'Tamil', mood: 'Melancholic', isBollywood: false },
  // Marathi
  { id: 't27', title: 'Zingat', artist: 'Ajay-Atul', artistId: '9', album: 'Sairat', albumId: 'a19', duration: 289, coverUrl: partyCover, language: 'Marathi', mood: 'Energetic', isBollywood: false },
  { id: 't28', title: 'Yad Lagla', artist: 'Ajay-Atul', artistId: '9', album: 'Sairat', albumId: 'a19', duration: 312, coverUrl: romanticCover, language: 'Marathi', mood: 'Romantic', isBollywood: false },
  { id: 't29', title: 'Sapna Jahan', artist: 'Ajay-Atul', artistId: '9', album: 'Brothers', albumId: 'a20', duration: 276, coverUrl: chillCover, language: 'Marathi', mood: 'Chill', isBollywood: true },
  // Punjabi
  { id: 't30', title: 'Lemonade', artist: 'Diljit Dosanjh', artistId: '10', album: 'GOAT', albumId: 'a21', duration: 198, coverUrl: partyCover, language: 'Punjabi', mood: 'Party', isBollywood: false },
  { id: 't31', title: 'Proper Patola', artist: 'Diljit Dosanjh', artistId: '10', album: 'Nawab', albumId: 'a22', duration: 223, coverUrl: partyCover, language: 'Punjabi', mood: 'Party', isBollywood: false },
  { id: 't32', title: 'Do You Know', artist: 'Diljit Dosanjh', artistId: '10', album: 'Concert', albumId: 'a23', duration: 267, coverUrl: chillCover, language: 'Punjabi', mood: 'Chill', isBollywood: false },
  // Telugu
  { id: 't33', title: 'Dheera Dheera', artist: 'S.P. Balasubrahmanyam', artistId: '11', album: 'Muthu', albumId: 'a24', duration: 356, coverUrl: partyCover, language: 'Telugu', mood: 'Energetic', isBollywood: false },
  { id: 't34', title: 'Roja Roja', artist: 'S.P. Balasubrahmanyam', artistId: '11', album: 'Roja', albumId: 'a25', duration: 298, coverUrl: romanticCover, language: 'Tamil', mood: 'Romantic', isBollywood: false },
  // English (existing style + mood tags)
  { id: 't35', title: 'Blinding Lights', artist: 'The Weeknd', artistId: '1', album: 'After Hours', albumId: 'a26', duration: 200, coverUrl: partyCover, language: 'English', mood: 'Party' },
  { id: 't36', title: 'Levitating', artist: 'Dua Lipa', artistId: '2', album: 'Future Nostalgia', albumId: 'a27', duration: 203, coverUrl: partyCover, language: 'English', mood: 'Happy' },
  { id: 't37', title: 'Peaches', artist: 'Justin Bieber', artistId: '3', album: 'Justice', albumId: 'a28', duration: 190, coverUrl: chillCover, language: 'English', mood: 'Chill' },
  { id: 't38', title: 'Save Your Tears', artist: 'The Weeknd', artistId: '1', album: 'After Hours', albumId: 'a26', duration: 215, coverUrl: romanticCover, language: 'English', mood: 'Sad' },
  { id: 't39', title: 'Heat Waves', artist: 'Glass Animals', artistId: '4', album: 'Dreamland', albumId: 'a29', duration: 239, coverUrl: chillCover, language: 'English', mood: 'Chill' },
  { id: 't40', title: 'Shake It Off', artist: 'Taylor Swift', artistId: '1', album: '1989', albumId: 'a30', duration: 219, coverUrl: partyCover, language: 'English', mood: 'Happy' }
];

export const albums: Album[] = [
  {
    id: 'a1',
    title: 'Digital Dreams',
    artist: 'Nova Waves',
    artistId: '1',
    coverUrl: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDQ3MzgxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2025,
    tracks: tracks.slice(0, 3)
  },
  {
    id: 'a2',
    title: 'Underground',
    artist: 'Echo Circuit',
    artistId: '2',
    coverUrl: 'https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2024,
    tracks: tracks.slice(3, 6)
  },
  {
    id: 'a3',
    title: 'Cosmic Voyage',
    artist: 'Lunar Dreams',
    artistId: '3',
    coverUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2026,
    tracks: tracks.slice(6, 9)
  },
  {
    id: 'a4',
    title: 'Future Shock',
    artist: 'Cyber Pulse',
    artistId: '4',
    coverUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    year: 2025,
    tracks: tracks.slice(9, 12)
  },
  { id: 'a5', title: 'Aashiqui 2', artist: 'Arijit Singh', artistId: '6', coverUrl: romanticCover, year: 2013, tracks: tracks.filter(t => t.albumId === 'a5') },
  { id: 'a6', title: 'Ae Dil Hai Mushkil', artist: 'Arijit Singh', artistId: '6', coverUrl: romanticCover, year: 2016, tracks: tracks.filter(t => t.albumId === 'a6') },
  { id: 'a7', title: 'Brahmastra', artist: 'A.R. Rahman', artistId: '5', coverUrl: bollywoodCover, year: 2022, tracks: tracks.filter(t => t.albumId === 'a7') },
  { id: 'a8', title: 'Slumdog Millionaire', artist: 'A.R. Rahman', artistId: '5', coverUrl: partyCover, year: 2008, tracks: tracks.filter(t => t.albumId === 'a8') },
  { id: 'a9', title: 'Rockstar', artist: 'A.R. Rahman', artistId: '5', coverUrl: chillCover, year: 2011, tracks: tracks.filter(t => t.albumId === 'a9') },
  { id: 'a10', title: 'Tamasha', artist: 'A.R. Rahman', artistId: '5', coverUrl: romanticCover, year: 2015, tracks: tracks.filter(t => t.albumId === 'a10') },
  { id: 'a11', title: 'Agent Vinod', artist: 'Arijit Singh', artistId: '6', coverUrl: romanticCover, year: 2012, tracks: tracks.filter(t => t.albumId === 'a11') },
  { id: 'a12', title: 'Bajirao Mastani', artist: 'Shreya Ghoshal', artistId: '7', coverUrl: bollywoodCover, year: 2015, tracks: tracks.filter(t => t.albumId === 'a12') },
  { id: 'a13', title: 'Kabhi Khushi Kabhie Gham', artist: 'Shreya Ghoshal', artistId: '7', coverUrl: romanticCover, year: 2001, tracks: tracks.filter(t => t.albumId === 'a13') },
  { id: 'a14', title: 'Ek Villain', artist: 'Ankit Tiwari', artistId: '6', coverUrl: romanticCover, year: 2014, tracks: tracks.filter(t => t.albumId === 'a14') },
  { id: 'a15', title: '3', artist: 'Dhanush', artistId: '8', coverUrl: partyCover, year: 2012, tracks: tracks.filter(t => t.albumId === 'a15') },
  { id: 'a16', title: 'Asuran', artist: 'Dhanush', artistId: '8', coverUrl: chillCover, year: 2019, tracks: tracks.filter(t => t.albumId === 'a16') },
  { id: 'a17', title: 'Karnan', artist: 'Dhanush', artistId: '8', coverUrl: partyCover, year: 2021, tracks: tracks.filter(t => t.albumId === 'a17') },
  { id: 'a18', title: 'Kaaviya Thalaivan', artist: 'A.R. Rahman', artistId: '5', coverUrl: romanticCover, year: 2014, tracks: tracks.filter(t => t.albumId === 'a18') },
  { id: 'a19', title: 'Sairat', artist: 'Ajay-Atul', artistId: '9', coverUrl: romanticCover, year: 2016, tracks: tracks.filter(t => t.albumId === 'a19') },
  { id: 'a20', title: 'Brothers', artist: 'Ajay-Atul', artistId: '9', coverUrl: chillCover, year: 2015, tracks: tracks.filter(t => t.albumId === 'a20') },
  { id: 'a21', title: 'GOAT', artist: 'Diljit Dosanjh', artistId: '10', coverUrl: partyCover, year: 2020, tracks: tracks.filter(t => t.albumId === 'a21') },
  { id: 'a22', title: 'Nawab', artist: 'Diljit Dosanjh', artistId: '10', coverUrl: partyCover, year: 2018, tracks: tracks.filter(t => t.albumId === 'a22') },
  { id: 'a23', title: 'Concert', artist: 'Diljit Dosanjh', artistId: '10', coverUrl: chillCover, year: 2022, tracks: tracks.filter(t => t.albumId === 'a23') },
  { id: 'a24', title: 'Muthu', artist: 'S.P. Balasubrahmanyam', artistId: '11', coverUrl: partyCover, year: 1995, tracks: tracks.filter(t => t.albumId === 'a24') },
  { id: 'a25', title: 'Roja', artist: 'A.R. Rahman', artistId: '5', coverUrl: romanticCover, year: 1992, tracks: tracks.filter(t => t.albumId === 'a25') },
  { id: 'a26', title: 'After Hours', artist: 'The Weeknd', artistId: '1', coverUrl: partyCover, year: 2020, tracks: tracks.filter(t => t.albumId === 'a26') },
  { id: 'a27', title: 'Future Nostalgia', artist: 'Dua Lipa', artistId: '2', coverUrl: partyCover, year: 2020, tracks: tracks.filter(t => t.albumId === 'a27') },
  { id: 'a28', title: 'Justice', artist: 'Justin Bieber', artistId: '3', coverUrl: chillCover, year: 2021, tracks: tracks.filter(t => t.albumId === 'a28') },
  { id: 'a29', title: 'Dreamland', artist: 'Glass Animals', artistId: '4', coverUrl: chillCover, year: 2020, tracks: tracks.filter(t => t.albumId === 'a29') },
  { id: 'a30', title: '1989', artist: 'Taylor Swift', artistId: '1', coverUrl: partyCover, year: 2014, tracks: tracks.filter(t => t.albumId === 'a30') }
];

export const playlists: Playlist[] = [
  {
    id: 'p1',
    title: 'Night Drive Essentials',
    description: 'Perfect beats for cruising through neon-lit streets',
    coverUrl: 'https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDQ3MzgxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: [tracks[0], tracks[3], tracks[6], tracks[9]],
    creator: 'StreamWave',
    followers: 342567
  },
  {
    id: 'p2',
    title: 'Deep Focus',
    description: 'Ambient soundscapes for concentrated work sessions',
    coverUrl: 'https://images.unsplash.com/photo-1698156731209-b2fae65b5d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYWRpZW50JTIwZGFya3xlbnwxfHx8fDE3NzA0ODk0MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: [tracks[6], tracks[7], tracks[8], tracks[1]],
    creator: 'StreamWave',
    followers: 567234
  },
  {
    id: 'p3',
    title: 'Bass Explosion',
    description: 'Maximum energy, maximum bass, maximum impact',
    coverUrl: 'https://images.unsplash.com/photo-1740459057005-65f000db582f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBsaWdodHN8ZW58MXx8fHwxNzcwNDg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: [tracks[9], tracks[10], tracks[11], tracks[3]],
    creator: 'StreamWave',
    followers: 891234
  },
  {
    id: 'p4',
    title: 'Synthwave Sunday',
    description: 'Retro-futuristic vibes for the perfect weekend',
    coverUrl: 'https://images.unsplash.com/photo-1573120525707-4549889744f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NzAzNjQyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tracks: [tracks[0], tracks[1], tracks[2], tracks[4]],
    creator: 'StreamWave',
    followers: 234789
  },
  // Mood playlists
  { id: 'p-mood-1', title: 'Happy Hits', description: 'Feel-good anthems to brighten your day', coverUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400', tracks: [tracks[22], tracks[35], tracks[39], tracks[12], tracks[0]], creator: 'StreamWave', followers: 890123, category: 'mood', mood: 'Happy' },
  { id: 'p-mood-2', title: 'Sad & Melancholic', description: 'Songs for when you need to feel it all', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400', tracks: [tracks[13], tracks[17], tracks[25], tracks[37]], creator: 'StreamWave', followers: 654321, category: 'mood', mood: 'Sad' },
  { id: 'p-mood-3', title: 'Romantic Bollywood & More', description: 'Love songs in Hindi, Tamil, and English', coverUrl: romanticCover, tracks: [tracks[12], tracks[14], tracks[18], tracks[19], tracks[20], tracks[33]], creator: 'StreamWave', followers: 1200456, category: 'mood', mood: 'Romantic' },
  { id: 'p-mood-4', title: 'Energetic & Workout', description: 'High-energy tracks to fuel your moves', coverUrl: partyCover, tracks: [tracks[15], tracks[22], tracks[24], tracks[32], tracks[34], tracks[9]], creator: 'StreamWave', followers: 987654, category: 'mood', mood: 'Energetic' },
  { id: 'p-mood-5', title: 'Chill & Peaceful', description: 'Lo-fi, ambient, and easy listening', coverUrl: chillCover, tracks: [tracks[16], tracks[23], tracks[28], tracks[36], tracks[38]], creator: 'StreamWave', followers: 756432, category: 'mood', mood: 'Chill' },
  { id: 'p-mood-6', title: 'Party Anthems', description: 'Dance hits across languages', coverUrl: partyCover, tracks: [tracks[15], tracks[26], tracks[29], tracks[30], tracks[34], tracks[35]], creator: 'StreamWave', followers: 1100000, category: 'mood', mood: 'Party' },
  { id: 'p-mood-7', title: 'Focus & Deep Work', description: 'Concentration and productivity', coverUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400', tracks: [tracks[6], tracks[7], tracks[8], tracks[16]], creator: 'StreamWave', followers: 543210, category: 'mood', mood: 'Focus' },
  // Language playlists
  { id: 'p-lang-1', title: 'Hindi Hits', description: 'Top Hindi songs – Bollywood and indie', coverUrl: bollywoodCover, tracks: [tracks[12], tracks[13], tracks[14], tracks[15], tracks[16], tracks[17], tracks[18], tracks[19], tracks[20], tracks[21]], creator: 'StreamWave', followers: 2100000, category: 'language', language: 'Hindi' },
  { id: 'p-lang-2', title: 'Tamil Melodies', description: 'Kollywood favourites and classics', coverUrl: 'https://images.unsplash.com/photo-1611339555312-e607c8352fd7?w=400', tracks: [tracks[22], tracks[23], tracks[24], tracks[25], tracks[33]], creator: 'StreamWave', followers: 876543, category: 'language', language: 'Tamil' },
  { id: 'p-lang-3', title: 'Marathi Vibes', description: 'Marathi cinema and folk fusion', coverUrl: chillCover, tracks: [tracks[26], tracks[27], tracks[28]], creator: 'StreamWave', followers: 432109, category: 'language', language: 'Marathi' },
  { id: 'p-lang-4', title: 'Punjabi Beats', description: 'Bhangra and Punjabi pop', coverUrl: partyCover, tracks: [tracks[29], tracks[30], tracks[31]], creator: 'StreamWave', followers: 765432, category: 'language', language: 'Punjabi' },
  { id: 'p-lang-5', title: 'English Pop & Global', description: 'International pop and hits', coverUrl: partyCover, tracks: [tracks[34], tracks[35], tracks[36], tracks[37], tracks[38], tracks[39]], creator: 'StreamWave', followers: 1500000, category: 'language', language: 'English' },
  { id: 'p-lang-6', title: 'Telugu Tracks', description: 'Tollywood hits and evergreen songs', coverUrl: romanticCover, tracks: [tracks[32], tracks[33]], creator: 'StreamWave', followers: 567890, category: 'language', language: 'Telugu' },
  // Bollywood playlists
  { id: 'p-bolly-1', title: 'Bollywood Romance', description: 'Iconic love songs from Hindi cinema', coverUrl: romanticCover, tracks: [tracks[12], tracks[14], tracks[18], tracks[19], tracks[20], tracks[21]], creator: 'StreamWave', followers: 1850000, category: 'bollywood' },
  { id: 'p-bolly-2', title: 'Bollywood Dance', description: 'Peppy and dance-ready Bollywood tracks', coverUrl: partyCover, tracks: [tracks[15], tracks[26], tracks[28]], creator: 'StreamWave', followers: 1234567, category: 'bollywood' },
  { id: 'p-bolly-3', title: 'Bollywood Classics', description: 'Evergreen hits from the 90s and 2000s', coverUrl: bollywoodCover, tracks: [tracks[16], tracks[17], tracks[20], tracks[21]], creator: 'StreamWave', followers: 998765, category: 'bollywood' },
  { id: 'p-bolly-4', title: 'Bollywood Mix', description: 'Best of Hindi cinema – all moods', coverUrl: bollywoodCover, tracks: [tracks[12], tracks[15], tracks[16], tracks[17], tracks[20], tracks[22]], creator: 'StreamWave', followers: 2100000, category: 'bollywood' }
];

export const moodPlaylists = playlists.filter((p): p is Playlist & { mood: NonNullable<Playlist['mood']> } => p.category === 'mood');
export const languagePlaylists = playlists.filter((p): p is Playlist & { language: NonNullable<Playlist['language']> } => p.category === 'language');
export const bollywoodPlaylists = playlists.filter(p => p.category === 'bollywood');
export const bollywoodTracks = tracks.filter(t => t.isBollywood === true);
export const featuredBollywoodPlaylist = playlists.find(p => p.id === 'p-bolly-4') ?? bollywoodPlaylists[0];
