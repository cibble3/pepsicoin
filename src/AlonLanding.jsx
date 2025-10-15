import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { brand } from "./brand.config";

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const AlonLanding = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
     <div className="relative flex flex-col items-center overflow-x-hidden" style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}>
       {/* Radial gradient background (decorative) */}
       <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at center, color-mix(in oklab, var(--color-primary) 20%, transparent) 0%, transparent 70%)" }} />

       {/* Lucky cloud motif (top-right) */}
       <svg
         aria-hidden
         className="fixed right-6 top-6 w-24 h-16 opacity-70 pointer-events-none"
         viewBox="0 0 200 100"
         fill="none"
         style={{ color: "var(--color-primary)" }}
       >
         <path
           d="M20 60c8-20 40-30 60-10 10-20 40-25 60-5 20 0 30 10 30 25 0 20-15 30-35 25-10 15-35 15-50 0-20 10-45 0-45-20 0-6 2-11 5-15z"
           stroke="currentColor"
           strokeWidth="6"
           fill="transparent"
           strokeLinecap="round"
           strokeLinejoin="round"
         />
       </svg>

       {/* Vertical 吉祥 (left side) */}
       <div className="fixed left-6 top-1/4 z-10 select-none pointer-events-none" style={{ color: "var(--color-primary)" }}>
         <div className="text-5xl leading-[1.15] tracking-widest opacity-80" style={{ writingMode: "vertical-rl" }}>
           吉祥
         </div>
       </div>
 
       {/* Hero Section */}
       <div className="min-h-[75vh] flex flex-col items-center justify-center relative pb-8">
         {/* Hero Text */}
         <div className="text-center z-20 px-4 mb-6 max-w-[900px]">
           <motion.h1
             variants={fadeIn(0.1)}
             initial="hidden"
             animate="show"
             className="text-[clamp(2.2rem,5.5vw,5rem)] font-extrabold leading-tight tracking-tight drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] mt-[150px]"
           >
             {brand.copy?.heroTitle || "🥤 Join the Movement"}
           </motion.h1>
           <motion.p
             variants={fadeIn(0.25)}
             initial="hidden"
             animate="show"
             className="mt-3 text-[clamp(1rem,1.6vw,1.6rem)] text-gray-100"
           >
             {brand.copy?.heroBody}
           </motion.p>
         </div>

         {/* Character */}
         <div className="relative flex flex-col items-center z-20">
           <div className="absolute w-[62vw] max-w-[840px] aspect-square rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ backgroundColor: "color-mix(in oklab, var(--color-primary) 20%, transparent)" }} />
           <motion.img
             src={brand.assets.character}
             alt={`${brand.token.name} Character`}
             style={{
               x: mouse.x * 0.35,
               y: mouse.y * 0.35,
               rotate: mouse.x * 0.07,
             }}
             className="w-[clamp(260px,28vw,420px)] drop-shadow-[0_0_35px_rgba(255,255,255,0.35)] select-none pointer-events-none mb-5"
             animate={{
               y: [0, -24, 0],
               scale: [1, 1.03, 1],
               transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
             }}
           />
           <motion.div
             variants={fadeIn(0.5)}
             initial="hidden"
             animate="show"
             className="flex flex-wrap justify-center gap-4 mb-6"
           >
             <a
               href={brand.links.ctaPrimary.href}
               target="_blank"
               rel="noopener noreferrer"
               className="px-6 py-3 rounded-lg font-bold text-base shadow-[var(--ring-glow)] hover:scale-105 transition-all"
               style={{ backgroundColor: "var(--color-primary)", color: "var(--color-primary-contrast)" }}
             >
               {brand.links.ctaPrimary.label}
             </a>
             <a
               href={brand.links.ctaSecondary.href}
               target="_blank"
               rel="noopener noreferrer"
               className="px-6 py-3 rounded-lg border-2 font-bold text-base transition-all hover:scale-105"
               style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}
             >
               {brand.links.ctaSecondary.label}
             </a>
           </motion.div>

           {/* Bullets */}
           <motion.ul
             variants={fadeIn(0.6)}
             initial="hidden"
             animate="show"
             className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-[0.95rem] mt-[65px] mb-8"
           >
             {(brand.copy?.bullets || []).map((b, i) => (
               <li key={i} className="px-3 py-2 rounded-lg border" style={{ borderColor: "color-mix(in oklab, var(--color-primary) 40%, transparent)" }}>
                 {b}
               </li>
             ))}
           </motion.ul>
         </div>
       </div>

       {/* What is */}
       <div className="min-h-[60vh] flex flex-col items-center justify-center relative pt-4">
         <div className="text-center z-20 px-6">
           <motion.h2
             variants={fadeIn(0.2)}
             initial="hidden"
             animate="show"
             className="text-[clamp(2rem,4vw,3rem)] font-bold mb-3"
           >
             What is {brand.token.symbol}?
           </motion.h2>
           <motion.p
             variants={fadeIn(0.3)}
             initial="hidden"
             animate="show"
             className="max-w-[800px] mx-auto text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed mb-6"
             style={{ color: "color-mix(in oklab, var(--color-text) 80%, #000)" }}
           >
             A refreshing blend of meme energy and blue can swagger. Luck on red, shine in gold.
           </motion.p>

           <div className="flex flex-wrap justify-center gap-6 max-w-[1200px] mx-auto">
             {[
               { title: "💰 Supply", text: "1,000,000,000 " + brand.token.symbol },
               { title: "🥤 Flavor", text: "Crisp • Bold • Lucky" },
               { title: "吉祥", text: "Prosperity Vibes" },
             ].map((item, i) => (
               <motion.div
                 key={i}
                 whileHover={{ scale: 1.05 }}
                 className="border rounded-xl p-6 backdrop-blur-md w-[280px] transition-all"
                 style={{ backgroundColor: "rgba(0,0,0,0.25)", borderColor: "color-mix(in oklab, var(--color-primary) 50%, transparent)" }}
               >
                 <h3 className="font-bold text-lg mb-2" style={{ color: "var(--color-primary)" }}>{item.title}</h3>
                 <p className="text-gray-100 text-base">{item.text}</p>
               </motion.div>
             ))}
           </div>
         </div>
       </div>

       {/* Ticker section */}
       <div className="w-full bg-black/30 backdrop-blur-md border-t" style={{ borderColor: "color-mix(in oklab, var(--color-primary) 50%, transparent)" }}>
         <div className="flex overflow-hidden">
           <div className="animate-[marquee_30s_linear_infinite] whitespace-nowrap py-2 flex text-sm font-bold tracking-[0.2em]" style={{ color: "var(--color-primary)" }}>
             {Array(3)
               .fill([
                 brand.token.symbol,
                 "百事可乐",
                 "PEPE ENERGY",
                 "吉祥如意",
                 "CRISP + BOLD",
               ])
               .flat()
               .map((text, i) => (
                 <span key={i} className="mx-8">
                   {text}
                 </span>
               ))}
           </div>
         </div>
         <div className="py-1.5 text-xs text-center border-t" style={{ borderColor: "color-mix(in oklab, var(--color-primary) 20%, transparent)", color: "color-mix(in oklab, var(--color-text) 75%, #000)" }}>
           © {new Date().getFullYear()} {brand.token.symbol} — {brand.token.tagline} {" "}
           <span className="font-medium" style={{ color: "var(--color-primary)" }}>好运连连</span>
         </div>
       </div>
     </div>
  );
};

export default AlonLanding;
