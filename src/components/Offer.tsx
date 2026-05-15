import { motion } from "motion/react";
import { WavyDivider } from "./Decorations";
import { Coffee, IceCream, Cookie, Droplets, Sparkles, CupSoda } from "lucide-react";

export const Offer = () => {
  const items = [
    {
      title: "Lody Rzemieślnicze",
      description: "Nasza duma. Tworzone tradycyjnymi metodami z naturalnych owoców i śmietanki.",
      icon: <IceCream className="text-yellow-deep" size={32} />,
    },
    {
      title: "Chrupiące Gofry",
      description: "Zawsze świeże, podawane z Twoimi ulubionymi dodatkami i bitą śmietaną.",
      icon: <Cookie className="text-yellow-deep" size={32} />,
    },
    {
      title: "Dobra Kawa",
      description: "Aromatyczna, świeżo parzona. Idealny balans dla słodkiej chwili zapomnienia.",
      icon: <Coffee className="text-yellow-deep" size={32} />,
    },
    {
      title: "Rurki z Kremem",
      description: "Chrupiące i po brzegi wypełnione puszystą, bitą śmietaną.",
      icon: <Sparkles className="text-yellow-deep" size={32} />,
    },
    {
      title: "Bubble Tea",
      description: "Kolorowe, orzeźwiające i pełne smaku. Twoja ulubiona herbata z kuleczkami.",
      icon: <CupSoda className="text-yellow-deep" size={32} />,
    },
    {
      title: "Zimne Napoje",
      description: "Szeroki wybór schłodzonych napojów na upalne, letnie dni.",
      icon: <Droplets className="text-yellow-deep" size={32} />,
    },
  ];

  return (
    <section id="oferta" className="bg-bg-cream pt-20 pb-32">
      <WavyDivider color="var(--color-bg)" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow-deep font-bold mb-4 block">Co serwujemy</span>
          <h2 className="text-4xl md:text-6xl text-text">Nasza Słodka Oferta</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-[32px] border-2 border-border p-8 transition-all hover:border-yellow shadow-xl shadow-yellow/5 hover:shadow-yellow/20 flex flex-col items-center text-center group"
            >
              <div className="bg-yellow-light p-5 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black mb-3">{item.title}</h3>
              <p className="text-text-muted font-medium leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <WavyDivider flip color="var(--color-bg)" />
    </section>
  );
};
