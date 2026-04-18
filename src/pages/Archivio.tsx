import { useState } from 'react';
import { Play, Clock } from 'lucide-react';

const genres = ['Tutti', 'Dance', 'Rock', 'Hip Hop', 'Anni 80'];

const archives = [
  {
    id: 1,
    title: 'Notte Funky - Special Guest',
    date: '15 Mar 2024',
    duration: '2h 15m',
    genre: 'Dance',
    cover: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 2,
    title: 'Rock Legends del Sabato',
    date: '12 Mar 2024',
    duration: '3h 00m',
    genre: 'Rock',
    cover: 'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 3,
    title: 'Ritmo Urbano con MC Alex',
    date: '10 Mar 2024',
    duration: '1h 45m',
    genre: 'Hip Hop',
    cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 4,
    title: 'Nostalgia 80 - Best Of',
    date: '8 Mar 2024',
    duration: '2h 30m',
    genre: 'Anni 80',
    cover: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 5,
    title: 'House Nation - Marathon',
    date: '5 Mar 2024',
    duration: '4h 00m',
    genre: 'Dance',
    cover: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 6,
    title: 'Classic Rock Hits',
    date: '3 Mar 2024',
    duration: '2h 00m',
    genre: 'Rock',
    cover: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 7,
    title: 'Urban Beats Showcase',
    date: '1 Mar 2024',
    duration: '1h 30m',
    genre: 'Hip Hop',
    cover: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 8,
    title: 'Anni 80 Dance Party',
    date: '28 Feb 2024',
    duration: '2h 45m',
    genre: 'Anni 80',
    cover: 'https://images.pexels.com/photos/2114365/pexels-photo-2114365.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export function Archivio() {
  const [selectedGenre, setSelectedGenre] = useState('Tutti');

  const filteredArchives =
    selectedGenre === 'Tutti'
      ? archives
      : archives.filter((archive) => archive.genre === selectedGenre);

  return (
    <div className="pb-24">
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          Archivio Trasmissioni
        </h1>
        <p className="text-lg text-gray-300 mb-12">
          Ascolta le registrazioni dei tuoi programmi preferiti
        </p>

        <div className="flex flex-wrap gap-3 mb-12">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedGenre === genre
                  ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] border border-[#FF6B00]/50 text-white shadow-[0_0_20px_rgba(255,107,0,0.4)]'
                  : 'bg-[#111111]/50 text-gray-300 border border-gray-800/50 hover:border-[#FF6B00]/50'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArchives.map((archive) => (
            <div
              key={archive.id}
              className="group relative bg-[#111111]/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-800/50 hover:border-[#FF6B00]/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={archive.cover}
                  alt={archive.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-3 py-1 bg-[#FF6B00] text-white text-xs font-bold rounded-full">
                    {archive.genre}
                  </span>
                </div>
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF0033] flex items-center justify-center shadow-[0_0_30px_rgba(255,0,51,0.6)]">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-base mb-2 line-clamp-2">{archive.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{archive.date}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{archive.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
