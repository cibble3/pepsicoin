# ===== $ALON Landing Page: One-Shot Setup =====

# 1) Scaffold project
npx create-react-app aloncoin
cd aloncoin

# 2) Install deps
npm install framer-motion tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3) Configure Tailwind
cat > tailwind.config.js <<'EOF'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
EOF

# 4) Global CSS (Tailwind + marquee + chrome shimmer)
cat > src/index.css <<'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ===== Conviction Ticker ===== */
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee { animation: marquee 15s linear infinite; }

/* ===== Chrome Shimmer Text ===== */
.shimmer-text {
  position: relative;
  display: inline-block;
  overflow: hidden;
  background: linear-gradient(90deg, #a0a0a0 0%, #ffffff 40%, #a0a0a0 60%, #5f5f5f 100%);
  background-size: 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: chromeShimmer 4s linear infinite;
  letter-spacing: 1px;
  text-shadow: 0 0 15px rgba(180, 220, 255, 0.2);
}
.shimmer-text:hover { animation: chromeShimmer 1.5s linear infinite; }
@keyframes chromeShimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.shimmer-text::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 4px;
  box-shadow: 0 0 30px rgba(150, 200, 255, 0.3);
  z-index: -1;
}
EOF

# 5) React: full landing page component
cat > src/AlonLanding.jsx <<'EOF'
import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const AlonLanding = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]); // parallax down on scroll
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black text-white flex flex-col overflow-x-hidden relative">
      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center flex-grow text-center px-4 py-24 overflow-hidden">
        {/* Glow aura */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" />
        </div>

        {/* Floating character (swap asset path if needed) */}
        <motion.img
          src="/assets/alon.png"
          alt="Alon Character"
          style={{ y, x: mouse.x, rotate: mouse.x * 0.8 }}
          className="absolute w-[400px] md:w-[600px] opacity-80 pointer-events-none select-none"
        />

        <motion.h1
          variants={fadeIn(0.1)}
          initial="hidden"
          animate="show"
          className="relative text-5xl md:text-7xl font-bold mb-6 leading-tight z-10"
        >
          I don’t chase pumps.<br />
          <span className="relative inline-block shimmer-text">I am the pump.</span>
        </motion.h1>

        <motion.p
          variants={fadeIn(0.3)}
          initial="hidden"
          animate="show"
          className="text-xl md:text-2xl mb-8 text-gray-300 z-10"
        >
          $ALON – The Currency of Conviction.
        </motion.p>

        <motion.div
          variants={fadeIn(0.5)}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row gap-4 z-10"
        >
          <a
            href="https://pump.fun"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-md hover:bg-yellow-300 transition shadow-lg shadow-yellow-400/30"
          >
            Buy on Pump.fun
          </a>
          <a
            href="#about"
            className="border border-yellow-400 text-yellow-400 font-semibold px-8 py-3 rounded-md hover:bg-yellow-400 hover:text-black transition"
          >
            Join the Movement
          </a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-gray-950 py-24 px-6 md:px-16 text-center relative z-10">
        <motion.h2
          variants={fadeIn(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-8"
        >
          What is $ALON?
        </motion.h2>
        <motion.p
          variants={fadeIn(0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed"
        >
          $ALON isn’t a token you buy — it’s one you become. Built for those with conviction,
          grit, and the refusal to fold. No hype, no mercy, no excuses. Just belief, momentum,
          and domination.
        </motion.p>

        <motion.div
          variants={fadeIn(0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-left"
        >
          {[
            { title: "💰 Supply", text: "1,000,000,000 $ALON" },
            { title: "🚀 Launch", text: "Live on Pump.fun" },
            { title: "🔥 Symbol", text: "$ALON — Conviction Coin" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-black/40 p-6 rounded-xl border border-gray-700 w-64 backdrop-blur-sm hover:border-yellow-400 transition-all"
            >
              <h3 className="text-yellow-400 text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* TICKER STRIP */}
      <div className="overflow-hidden border-y border-yellow-400 bg-black py-3">
        <div className="whitespace-nowrap flex animate-marquee">
          {Array(3)
            .fill([
              "$ALON",
              "STOP BEING POOR",
              "I AM THE PUMP",
              "CURRENCY OF CONVICTION",
              "BUY OR BE BROKE",
            ])
            .flat()
            .map((phrase, i) => (
              <span key={i} className="mx-6 text-yellow-400 text-lg font-semibold tracking-wider">
                {phrase}
              </span>
            ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="py-10 text-center border-t border-gray-800 text-gray-500">
        <motion.p variants={fadeIn(0.2)} initial="hidden" whileInView="show">
          © {new Date().getFullYear()} $ALON — The Currency of Conviction.
        </motion.p>
        <motion.p
          variants={fadeIn(0.4)}
          initial="hidden"
          whileInView="show"
          className="text-sm mt-2 text-yellow-400"
        >
          Stop being poor.
        </motion.p>
      </footer>
    </div>
  );
};

export default AlonLanding;
EOF

# 6) Hook component into the app
cat > src/App.jsx <<'EOF'
import React from "react";
import AlonLanding from "./AlonLanding";
const App = () => <AlonLanding />;
export default App;
EOF

# 7) Tiny placeholder image so the page renders immediately
# (1x1 transparent PNG)
mkdir -p public/assets
cat > public/assets/alon.png <<'EOF'
iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABqVh4WQAAAABJRU5ErkJggg==
EOF
# (Note: replace public/assets/alon.png with your real character art when ready)

# 8) Launch dev server
npm start
