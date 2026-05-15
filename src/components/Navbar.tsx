import { motion, AnimatePresence } from "motion/react";
import { Facebook, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: "O nas", href: "#o-nas" },
    { name: "Oferta", href: "#oferta" },
    { name: "Galeria", href: "#galeria" },
    { name: "Lokalizacje", href: "#lokalizacje" },
    { name: "Kontakt", href: "#kontakt" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="font-display text-2xl font-black text-text leading-none">RoWeLove</span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-yellow-deep">Lody Rzemieślnicze</span>
          </motion.div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group py-2 text-sm font-bold text-text-muted hover:text-text transition-colors"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <a 
              href="https://www.facebook.com/profile.php?id=100063129556483" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-yellow-light transition-colors text-text hidden sm:block"
            >
              <Facebook size={20} />
            </a>
            <a 
              href="#lokalizacje" 
              className="hidden sm:flex items-center space-x-2 bg-yellow text-text px-4 py-2 rounded-full font-bold text-sm hover:bg-yellow-deep transition-all shadow-sm active:scale-95"
            >
              <MapPin size={16} />
              <span>Gdzie jesteśmy?</span>
            </a>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-full hover:bg-yellow-light transition-colors text-text"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg border-b border-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-lg font-bold text-text hover:bg-yellow-light rounded-2xl transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex items-center space-x-4 px-3">
                <a 
                  href="https://www.facebook.com/profile.php?id=100063129556483" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-white border-2 border-border text-text"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="#lokalizacje" 
                  onClick={() => setIsOpen(false)}
                  className="flex-grow flex justify-center items-center space-x-2 bg-yellow text-text py-4 rounded-2xl font-black text-sm"
                >
                  <MapPin size={16} />
                  <span>Nasze lokalizacje</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
