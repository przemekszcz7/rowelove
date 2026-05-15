import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";

export const Locations = () => {
  const locations = [
    {
      name: "Park na Zdrowiu",
      address: "ul. Konstantynowska, Łódź",
      img: "https://i.postimg.cc/RZ2wy90S/490524298-989162309864745-1620637997683650010-n.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=Park+na+Zdrowiu+Konstantynowska+Łódź"
    },
    {
      name: "Babickiego 8",
      address: "ul. Babickiego 8, Łódź",
      img: "https://i.postimg.cc/gkJR0rXr/678925250-1269376778509962-9075368347553950830-n.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=Babickiego+8+Łódź"
    },
    {
      name: "Czernika 10",
      address: "ul. Czernika 10, Łódź",
      img: "https://i.postimg.cc/4xcYKcJs/688313330-1274155781365395-1136964000649459078-n.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=Czernika+10+Łódź"
    },
    {
      name: "Park Podolskiego",
      address: "ul. Tatrzańska 83C, Łódź",
      img: "https://i.postimg.cc/pTLVB5t8/500415762-1017222147058761-4355569809670103295-n.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=Tatrzańska+83C+Łódź"
    }
  ];

  return (
    <section id="lokalizacje" className="bg-bg-section py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow-deep font-bold mb-4 block">Znajdź nas blisko siebie</span>
            <h2 className="text-4xl md:text-6xl text-text">Nasze Lokalizacje</h2>
          </div>
          <p className="text-text-muted max-w-sm font-medium">
            Jesteśmy tam, gdzie Ty! Odwiedź nasze punkty w najpiękniejszych parkach i osiedlach Łodzi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {locations.map((loc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[40px] overflow-hidden border-2 border-border flex flex-col sm:flex-row h-full group"
            >
              <div className="sm:w-1/2 relative overflow-hidden">
                <img 
                  src={loc.img} 
                  alt={loc.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="sm:w-1/2 p-8 flex flex-col justify-center">
                <div className="mb-6">
                  <div className="bg-yellow/10 w-12 h-12 rounded-2xl flex items-center justify-center text-yellow-deep mb-4">
                    <MapPin size={24} />
                  </div>
                  <h3 className="text-2xl font-black mb-2">{loc.name}</h3>
                  <p className="text-text-muted font-medium">{loc.address}</p>
                </div>
                
                <a 
                  href={loc.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-text font-black hover:text-yellow-deep transition-colors group/btn"
                >
                  <Navigation size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  <span>Nawiguj do punktu</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
