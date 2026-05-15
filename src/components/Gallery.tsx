import { motion } from "motion/react";

export const Gallery = () => {
  const images = [
    "https://i.postimg.cc/Zq7n2xHf/480512313-953368226777487-3998186654766021414-n.jpg",
    "https://i.postimg.cc/q7bqSxwF/480529415-953369603444016-9169667307178945611-n.jpg",
    "https://i.postimg.cc/cJ9C2Bhc/480729748-954096443371332-876313270123675554-n.jpg",
    "https://i.postimg.cc/8CKc9m4M/480736381-954096273371349-5119047047938384925-n.jpg",
    "https://i.postimg.cc/QM4CwJmg/481106190-954094493371527-2165150381527547795-n.jpg",
    "https://i.postimg.cc/MGPHNm5b/481309018-954093610038282-7846399645398011084-n.jpg",
  ];

  return (
    <section id="galeria" className="bg-bg py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow-deep font-bold mb-4 block">Uchwycone w obiektywie</span>
          <h2 className="text-4xl md:text-6xl text-text">Chwile pełne osłody</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-[40px] border-2 border-border shadow-md"
            >
              <img 
                src={img} 
                alt={`RoWeLove galeria ${index + 1}`}
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-yellow/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
