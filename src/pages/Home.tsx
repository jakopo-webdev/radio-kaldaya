import { useAudio } from '../contexts/AudioContext';
import { Play, Music } from 'lucide-react';
import furnaceLogo from '../assets/radio-kaldaya-white-furnace.svg';

const shows = [
  {
    id: 1,
    title: 'Notte Funky',
    host: 'DJ Marco',
    genre: 'Dance',
    cover: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 2,
    title: 'Ritmo Urbano',
    host: 'MC Alex',
    genre: 'Hip Hop',
    cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 3,
    title: 'Nostalgia 80',
    host: 'Laura Rossi',
    genre: 'Anni 80',
    cover: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 4,
    title: 'House Nation',
    host: 'DJ Stefano',
    genre: 'House',
    cover: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export function Home() {
  const { showPlayer } = useAudio();

  return (
    <div className="pb-24">
      <section className="relative h-[75vh] md:h-auto flex items-center justify-center overflow-hidden md:overflow-visible">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-center md:justify-start">
          <div className="hidden md:block relative pointer-events-none select-none">
            <div className="absolute left-[150px] top-[150px] z-20">
              <span className="smoke-puff smoke-x-1 smoke-delay-1" />
              <span className="smoke-puff smoke-x-2 smoke-delay-2" />
              <span className="smoke-puff smoke-x-3 smoke-delay-3" />
              <span className="smoke-puff smoke-x-4 smoke-delay-4" />
              <span className="smoke-puff smoke-x-2 smoke-delay-5" />
              <span className="smoke-puff smoke-x-3 smoke-delay-6" />
            </div>
            <img
              src={furnaceLogo}
              alt=""
              aria-hidden="true"
              className="relative bottom-20 z-10 w-[300px] h-auto opacity-95"
            />
          </div>
          <div className="text-center px-4 md:px-0 md:ml-44 lg:ml-64">
          <div className="mb-8">
            <button
              onClick={showPlayer}
              className="group relative w-32 h-32 mx-auto"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF0033] opacity-20 group-hover:opacity-30 transition-opacity animate-pulse"></div>
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF0033] flex items-center justify-center group-hover:shadow-[0_0_40px_rgba(255,0,51,0.8)] transition-all">
                <Play className="w-12 h-12 text-white ml-2" />
              </div>
            </button>
          </div>
          <p className="text-lg text-gray-300">Clicca per ascoltare</p>
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-r from-black via-[#0a0a0a] to-black border-y border-[#FF0033]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF0033] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF0033]"></span>
            </span>
            <span className="font-bold text-[#FF0033] uppercase tracking-wide" style={{ textShadow: '0 0 10px #FF0033' }}>
              In Onda
            </span>
          </div>
          <span className="text-gray-400">|</span>
          <span className="font-medium">Notte Funky con DJ Marco</span>
          <span className="text-gray-400 hidden md:inline">|</span>
          <span className="text-gray-400 text-sm hidden md:inline">22:00 – 00:00</span>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          I Nostri Show
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {shows.map((show) => (
            <div
              key={show.id}
              className="group relative bg-[#111111]/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-800/50 hover:border-[#FF6B00]/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={show.cover}
                  alt={show.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-3 py-1 bg-[#FF6B00] text-white text-xs font-bold rounded-full">
                    {show.genre}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{show.title}</h3>
                <p className="text-sm text-gray-400">con {show.host}</p>
              </div>
              <button className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF0033] flex items-center justify-center">
                  <Music className="w-8 h-8 text-white" />
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
