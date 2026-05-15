import { motion } from "motion/react";
import { Star, Quote, Facebook } from "lucide-react";

export const Reviews = () => {
  const reviews = [
    {
      name: "Maciej",
      text: "Polecam lody mega smaczne! 🙂 Pani która nakłada lody w Parku na zdrowiu mega sympatyczna ! 🙂 polecamy cała rodzinka 👍",
      stars: 5
    },
    {
      name: "Ania",
      text: "Smak oreo bardzo dobry. 👍 do tego super miła obsługa na Zdrowiu. Polecam!",
      stars: 5
    },
    {
      name: "Sara",
      text: "Przepyszne lody. Smaczne i tanie. Polecam ❤️❤️ Sok z Kałęczewa również bardzo dobry. Cieszę się, że jest ❤️❤️❤️",
      stars: 5
    },
  ];

  return (
    <section className="bg-bg py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow-deep font-bold mb-4 block">Co o nas mówicie</span>
          <h2 className="text-4xl md:text-6xl text-text">Wasze Opinie</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[40px] border-2 border-border relative flex flex-col items-center text-center shadow-lg hover:shadow-yellow/10 transition-all border-b-8 border-b-yellow/20"
            >
              <div className="absolute -top-6 bg-yellow p-4 rounded-3xl shadow-lg border-4 border-white">
                <Quote size={24} className="text-text" />
              </div>
              
              <div className="flex space-x-1 mb-6 mt-4">
                {[...Array(rev.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="var(--color-yellow)" className="text-yellow" />
                ))}
              </div>
              
              <p className="text-text-muted font-medium italic mb-8 flex-grow leading-relaxed">
                "{rev.text}"
              </p>
              
              <span className="font-display text-xl font-black">{rev.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://www.facebook.com/profile.php?id=100063129556483&sk=reviews" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-[#1877F2] text-white px-8 py-4 rounded-2xl font-black shadow-lg hover:bg-[#166FE5] transition-all hover:scale-105"
          >
            <Facebook size={24} />
            <span>Zobacz wszystkie opinie na Facebooku</span>
          </a>
        </div>
      </div>
      
      {/* Decorative sun rays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-square bg-[radial-gradient(circle,rgba(245,200,66,0.06)_0%,transparent_70%)] pointer-events-none -z-10" />
    </section>
  );
};
