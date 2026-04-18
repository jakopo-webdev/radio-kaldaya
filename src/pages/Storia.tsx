import { Radio, Users, Globe, TrendingUp, Headphones } from 'lucide-react';

const milestones = [
  {
    year: '1987',
    title: 'Nasce Radio Kaldaya',
    description: 'Tutto inizia in un piccolo appartamento a Milano. Un gruppo di giovani appassionati di musica decide di creare una radio pirata che trasmette i generi più innovativi dell\'epoca.',
    icon: Radio,
  },
  {
    year: '1995',
    title: 'Prima Trasmissione Ufficiale',
    description: 'Dopo anni di crescita underground, otteniamo la licenza ufficiale per trasmettere su tutto il territorio lombardo. Il segnale raggiunge oltre 500.000 ascoltatori.',
    icon: Globe,
  },
  {
    year: '2005',
    title: 'Lancio del Sito Web',
    description: 'Entriamo nell\'era digitale con il nostro primo sito web e lo streaming online. La comunità globale di Kaldaya inizia a prendere forma.',
    icon: Globe,
  },
  {
    year: '2015',
    title: '1 Milione di Ascoltatori',
    description: 'Superiamo il milione di ascoltatori mensili tra e streaming. Kaldaya diventa una delle radio indipendenti più seguite in Italia.',
    icon: TrendingUp,
  },
  {
    year: '2023',
    title: 'Streaming 24/7',
    description: 'Lancio del nuovo servizio di streaming ad alta qualità disponibile 24 ore su 24, 7 giorni su 7, con contenuti esclusivi e podcast on-demand.',
    icon: Headphones,
  },
];

const team = [
  {
    name: 'Pauline',
    avatar: 'https://scontent-fco2-1.cdninstagram.com/v/t51.75761-15/491445897_18265216051272530_5971200411840893955_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzYxMTkwMTQ1NzYyNjUyMjUxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=BFWwWwuus0YQ7kNvwHyP0_w&_nc_oc=AdoMJPk86xCAjhWOcOBq-coz2Q71toJeGsx02qTbEElL_qXRPUTsVNjvQkTwmb4Jd0qFPEX7so2YSnlfOzCXJZca&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-fco2-1.cdninstagram.com&_nc_gid=FWMOpBQ_HrUimPyWCkyFOA&_nc_ss=7a32e&oh=00_Af2HVgyjBwNQRgpQ3uaIIH2QyiH3uzE1WMYGGpSaxfIk_A&oe=69DC56A4',
  },
  {
    name: 'Max Volume',
    avatar: 'https://scontent-fco2-1.cdninstagram.com/v/t51.75761-15/491445714_18265216042272530_3539150467232931717_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ig_cache_key=MzYxMTkwMTQ1NzY2ODQ5NTY5OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=vjbBko4YR6UQ7kNvwHIrNTJ&_nc_oc=AdrR9ua9kcj1zdbd_KegjJPLJYJDDf4T1fibF6lyIPWA3AZtiLqDbSQB_wuThHglrPVVaDqaxIjZAgMWTAFCI4hb&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-fco2-1.cdninstagram.com&_nc_gid=FWMOpBQ_HrUimPyWCkyFOA&_nc_ss=7a32e&oh=00_Af1bQydxBUVHQghYbvI0VECcQBS_Yxi1iq8a_5V4iHTHDQ&oe=69DC61D3',
  },
  {
    name: 'Minnie',
    avatar: 'https://scontent-fco2-1.cdninstagram.com/v/t51.75761-15/490335643_18265216033272530_7615252259279681324_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzYxMTkwMTQ1NzYxNzk1MDgyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=cRXLKyZPuOoQ7kNvwFSRtT9&_nc_oc=AdrzX3tPIlSrgRi-0-LdnJ2hkVluCiPbQC2eCwuM9Fl2hliNPbBVkAuKLvQrC-QIuJz3kie0l8exav-dkUDhAdoy&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-fco2-1.cdninstagram.com&_nc_gid=FWMOpBQ_HrUimPyWCkyFOA&_nc_ss=7a32e&oh=00_Af0hwCIs3_I3DB0qEKOTe_QP16y657unkiFjqYgR91Y1uQ&oe=69DC4DBF',
  },
];

export function Storia() {
  return (
    <div className="pb-24">
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          La Nostra Storia
        </h1>
        <p className="text-lg text-gray-300 leading-relaxed mb-16">
          Radio Kaldaya nasce nel 1987 nel cuore di Milano, quando un gruppo di giovani visionari
          decide di dare voce alla musica che nessun altro osava trasmettere. Quella che è iniziata
          come una radio pirata in un piccolo appartamento si è trasformata in una delle stazioni
          indipendenti più influenti d'Italia, mantenendo sempre la stessa passione e autenticità
          che ci ha contraddistinto fin dal primo giorno.
        </p>

        <div className="space-y-12 relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FF6B00] via-[#FF8C00] to-transparent hidden md:block"></div>

          {milestones.map((milestone, index) => (
            <div
              key={milestone.year}
              className={`relative flex flex-col md:flex-row gap-6 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row'
              }`}
            >
              <div className="md:w-32 flex-shrink-0">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] rounded-full font-bold text-lg">
                  {milestone.year}
                </div>
              </div>

              <div className="flex-1 bg-[#111111]/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800/50 hover:border-[#FF6B00]/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.2)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF0033] flex items-center justify-center flex-shrink-0">
                    <milestone.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
          Chi Siamo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-[#111111]/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-800/50 hover:border-[#FF6B00]/50 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
