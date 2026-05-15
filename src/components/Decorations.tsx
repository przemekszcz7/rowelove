import { motion } from "motion/react";

export const SunDecoration = ({ className = "" }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 100 100"
    className={`rotate-slow ${className}`}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
  >
    <circle cx="50" cy="50" r="20" fill="var(--color-yellow)" />
    {[...Array(12)].map((_, i) => (
      <rect
        key={i}
        x="48"
        y="10"
        width="4"
        height="20"
        rx="2"
        fill="var(--color-yellow)"
        transform={`rotate(${i * 30} 50 50)`}
      />
    ))}
  </motion.svg>
);

export const IceCreamScoop = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 120" className={className}>
    {/* Cone */}
    <path
      d="M30 60 L50 110 L70 60 Z"
      fill="#D2B48C"
      stroke="#A0522D"
      strokeWidth="2"
    />
    <path
      d="M35 70 L65 70 M40 85 L60 85 M45 100 L55 100"
      stroke="#A0522D"
      strokeWidth="1.5"
      opacity="0.3"
    />
    {/* Scoops */}
    <circle cx="50" cy="45" r="22" fill="var(--color-yellow-light)" />
    <circle cx="35" cy="55" r="18" fill="var(--color-bg-cream)" />
    <circle cx="65" cy="55" r="18" fill="var(--color-yellow)" />
    {/* Cherry */}
    <circle cx="50" cy="25" r="6" fill="#FF4444" />
    <path d="M50 20 Q55 10 60 15" fill="none" stroke="#2D5A27" strokeWidth="2" />
  </svg>
);

export const Sparkle = ({ className = "" }: { className?: string }) => (
  <motion.svg
    viewBox="0 0 24 24"
    className={className}
    animate={{
      opacity: [0, 1, 0],
      scale: [0.8, 1.2, 0.8],
    }}
    transition={{
      duration: Math.random() * 2 + 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <path
      d="M12 0L14 8L22 10L14 12L12 20L10 12L2 10L10 8L12 0Z"
      fill="var(--color-yellow)"
    />
  </motion.svg>
);

export const WavyDivider = ({ 
  flip = false, 
  color = "var(--color-bg-cream)" 
}: { 
  flip?: boolean, 
  color?: string 
}) => (
  <div className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''}`}>
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="relative block w-full h-[60px]"
      style={{ fill: color }}
    >
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
    </svg>
  </div>
);

export const StampBadge = ({ className = "" }: { className?: string }) => (
  <div className={`inline-flex items-center justify-center p-4 rounded-full border-4 border-yellow/40 border-dashed rotate-3 font-mono text-xs font-bold uppercase tracking-widest text-yellow-deep ${className}`}>
    Z MIŁOŚCIĄ<br />RĘCZNIE ROBIONE
  </div>
);
