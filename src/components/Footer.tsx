import { motion } from "motion/react";
import { Facebook, Mail, MapPin, Instagram, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="kontakt" className="bg-bg-cream pt-20 pb-10 border-t border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="font-display text-2xl font-black text-text leading-none">RoWeLove</span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-yellow-deep">Lody Rzemieślnicze</span>
            </div>
            <p className="text-text-muted font-medium mb-6">
              Najlepsze lody rzemieślnicze w Łodzi. Każda gałka to kawałek słońca i radości, którymi chcemy się z Tobą dzielić każdego dnia.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100063129556483" target="_blank" rel="noopener noreferrer" className="bg-white p-3 rounded-2xl border-2 border-border text-text hover:border-yellow hover:text-yellow-deep transition-all shadow-sm">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white p-3 rounded-2xl border-2 border-border text-text hover:border-yellow hover:text-yellow-deep transition-all shadow-sm">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-black mb-6">Nawigacja</h4>
            <ul className="space-y-4 font-medium text-text-muted">
              <li><a href="#o-nas" className="hover:text-yellow-deep transition-colors">O nas</a></li>
              <li><a href="#oferta" className="hover:text-yellow-deep transition-colors">Nasza oferta</a></li>
              <li><a href="#lokalizacje" className="hover:text-yellow-deep transition-colors">Gdzie jesteśmy</a></li>
              <li><a href="#opinie" className="hover:text-yellow-deep transition-colors">Wasze opinie</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl font-black mb-6">Kontakt</h4>
            <ul className="space-y-4 font-medium text-text-muted">
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-yellow-deep" />
                <a href="mailto:rowelove.office@gmail.com" className="hover:text-yellow-deep transition-colors">rowelove.office@gmail.com</a>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-yellow-deep" />
                <span>Łódź, Polska</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl font-black mb-6">Godziny otwarcia</h4>
            <p className="text-text-muted font-medium mb-4">
              Zapraszamy w sezonie letnim:
            </p>
            <div className="bg-white p-6 rounded-3xl border-2 border-border">
              <p className="font-bold text-text mb-1">Poniedziałek - Niedziela</p>
              <p className="text-yellow-deep font-black text-lg">11:00 - 20:00</p>
              <p className="text-[10px] text-text-muted uppercase tracking-wider mt-2">*Godziny mogą ulec zmianie zależnie od pogody</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-text-muted">
          <p>© {new Date().getFullYear()} RoWeLove - Lody Rzemieślnicze. Wszelkie prawa zastrzeżone.</p>
          <p className="flex items-center">
            Wykonano z <Heart size={14} className="mx-1 text-red-500 fill-red-500" /> dla miłośników słodkości.
          </p>
        </div>
      </div>

      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-yellow/5 blur-[100px] rounded-full" />
    </footer>
  );
};
