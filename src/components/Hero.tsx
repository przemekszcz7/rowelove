import { motion } from "motion/react";
import { IceCreamScoop, SunDecoration, Sparkle, StampBadge } from "./Decorations";

export const Hero = () => {
  return (
    <section id="o-nas" className="relative overflow-hidden bg-bg py-20 lg:py-32 polka-dots">
      <SunDecoration className="absolute -top-20 -right-20 w-80 h-80 opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <StampBadge className="mb-6 lg:ml-2" />
            </motion.div>
            
            <h1 className="text-[clamp(2.75rem,8vw,8rem)] leading-[0.9] mb-8 text-text uppercase md:normal-case">
              Najlepsze <br />
              <span className="text-yellow italic">Lato Twojego </span> <br />
              Życia!
            </h1>
            
            <p className="text-xl text-text-muted max-w-lg mb-10 leading-relaxed font-medium">
              Odkryj magię słońca zamkniętą w każdej gałce naszych rzemieślniczych lodów. 
              Tworzone z pasją, sercem i najlepszych lokalnych składników.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#oferta"
                className="px-8 py-4 bg-yellow text-text rounded-2xl font-black text-lg shadow-lg hover:shadow-yellow/20 transition-all"
              >
                Sprawdź ofertę
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#lokalizacje"
                className="px-8 py-4 bg-white border-2 border-border text-text rounded-2xl font-black text-lg shadow-sm hover:border-yellow transition-all"
              >
                Nasze punkty
              </motion.a>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1, type: "spring" }}
              className="relative z-20 float-animation max-w-md mx-auto"
            >
              <IceCreamScoop className="w-full drop-shadow-2xl" />
            </motion.div>

            {/* Sparkles */}
            <Sparkle className="absolute top-10 left-10 w-8 h-8 z-30" />
            <Sparkle className="absolute bottom-20 right-10 w-10 h-10 z-30" />
            <Sparkle className="absolute top-40 right-20 w-6 h-6 z-30" />

            <div className="absolute inset-0 bg-yellow/10 blur-3xl rounded-full -z-10 scale-125" />
          </div>
        </div>
      </div>
    </section>
  );
};
