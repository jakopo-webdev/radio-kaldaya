import { Calendar, MapPin, Mail } from 'lucide-react';
import { useState } from 'react';

const featuredEvent = {
  title: 'Kaldaya Summer Fest 2026',
  date: '15 Luglio 2026',
  location: 'Parco Sempione, Milano',
  description: 'La festa estiva più attesa dell\'anno! 12 ore di musica no-stop con i migliori DJ della scena italiana e internazionale.',
  cover: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const upcomingEvents = [
  {
    id: 1,
    title: 'Notte Funk - Live DJ Set',
    date: '20 Apr',
    location: 'Alcatraz Milano',
    description: 'DJ Marco live con ospiti speciali',
  },
  {
    id: 2,
    title: 'Rock Night: Tribute Bands',
    date: '5 Mag',
    location: 'Fabrique Milano',
    description: 'Le migliori tribute band del rock italiano',
  },
  {
    id: 3,
    title: 'Hip Hop Block Party',
    date: '18 Mag',
    location: 'Leoncavallo Milano',
    description: 'MC Alex presenta i nuovi talenti urban',
  },
  {
    id: 4,
    title: 'Anni 80 Revival Party',
    date: '2 Giu',
    location: 'Rainbow Milano',
    description: 'Una serata dedicata ai grandi classici',
  },
  {
    id: 5,
    title: 'House Music Marathon',
    date: '15 Giu',
    location: 'Amnesia Milano',
    description: 'DJ Stefano & friends - 8 ore di house',
  },
];

export function Eventi() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Grazie per esserti iscritto!');
    setEmail('');
  };

  return (
    <div className="pb-24">
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          Eventi & Live
        </h1>
        <p className="text-lg text-gray-300 mb-12">
          Non perdere i nostri eventi live e le serate speciali
        </p>

        <div className="relative rounded-2xl overflow-hidden mb-16 group">
          <div className="relative h-48 sm:h-96">
            <img
              src={featuredEvent.cover}
              alt={featuredEvent.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
          </div>
          <div className="bg-[#0a0a0a] sm:bg-transparent sm:absolute sm:inset-0 sm:flex sm:items-end">
            <div className="p-6 sm:p-8 w-full">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] rounded-full text-sm font-bold mb-4">
                EVENTO IN EVIDENZA
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{featuredEvent.title}</h2>
              <div className="flex flex-wrap gap-6 text-gray-300 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FF6B00]" />
                  <span>{featuredEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#FF6B00]" />
                  <span>{featuredEvent.location}</span>
                </div>
              </div>
              <p className="text-base sm:text-lg text-gray-300 mb-6 max-w-2xl">
                {featuredEvent.description}
              </p>
              <button className="px-8 py-3 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] rounded-full font-bold hover:shadow-[0_0_30px_rgba(255,107,0,0.6)] transition-all">
                Scopri di più
              </button>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          Prossimi Eventi
        </h2>

        <div className="space-y-4 mb-16">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-[#111111]/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800/50 hover:border-[#FF6B00]/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.2)]"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#FF6B00] to-[#FF0033] rounded-lg flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">{event.date.split(' ')[0]}</span>
                    <span className="text-sm uppercase">{event.date.split(' ')[1]}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-[#FF6B00] transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <p className="text-gray-300">{event.description}</p>
                </div>
                <button className="px-6 py-2 bg-[#111111] border border-[#FF6B00]/50 rounded-full font-medium hover:bg-gradient-to-r hover:from-[#FF6B00] hover:to-[#FF8C00] hover:border-transparent transition-all">
                  Dettagli
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#111111] to-[#0a0a0a] rounded-2xl p-8 md:p-12 border border-[#FF6B00]/30">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#FF6B00] to-[#FF0033] rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Resta Aggiornato</h2>
            <p className="text-gray-300 mb-8">
              Iscriviti alla nostra newsletter per ricevere tutte le novità sui prossimi eventi e contenuti esclusivi
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="La tua email"
                className="flex-1 px-6 py-3 bg-black/50 border border-gray-700 rounded-full focus:outline-none focus:border-[#FF6B00] text-white placeholder-gray-500"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] rounded-full font-bold hover:shadow-[0_0_30px_rgba(255,107,0,0.6)] transition-all whitespace-nowrap"
              >
                Iscriviti
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
