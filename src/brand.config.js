export const brand = {
  token: {
    symbol: "$PEPSI",
    name: "Pepsi Pepe",
    tagline: "Crisp, Bold, Lucky.",
  },
  colors: {
    background: "#d81e06", // auspicious red
    text: "#ffffff",
    primary: "#f5c518", // gold/yellow accent
    primaryContrast: "#000000",
    muted: "#f3f4f6",
  },
  links: {
    ctaPrimary: {
      label: "Buy $PEPSI",
      href: "https://pump.fun/coin/u389yqdvBT8uyYtPfjbWBA7xUgDhhL1FoEdKHFNpump",
    },
    ctaSecondary: {
      label: "Join the X Community",
      href: "https://x.com/i/communities/1978322828140106070",
    },
  },
  assets: {
    character: process.env.PUBLIC_URL + "/assets/pepsi-pepe.png",
    banner: process.env.PUBLIC_URL + "/assets/alon_banner.png",
    logo: process.env.PUBLIC_URL + "/assets/alon.png",
  },
  copy: {
    heroTitle: "🥤 Join the $PEPSI Movement",
    heroBody:
      "The people’s drink just became the people’s coin. Change your PFP, join the X comms, raid the timeline — let’s make this memecoin fizz and explode all over the charts. 💥",
    bullets: [
      "✅ DOXXED. BASED. BUILT DIFFERENT.",
      "🎥 LIVE STREAMING ON PUMP.FUN",
      "🔒 DEV LOCKED ALL HIS TOKENS — ZERO RUG ENERGY",
    ],
  },
};

export function applyBrandToCSSVariables(cfg = brand) {
  const root = document.documentElement;
  if (!root) return;
  const { colors } = cfg;
  if (!colors) return;
  root.style.setProperty("--color-bg", colors.background);
  root.style.setProperty("--color-text", colors.text);
  root.style.setProperty("--color-primary", colors.primary);
  root.style.setProperty("--color-primary-contrast", colors.primaryContrast);
  root.style.setProperty("--color-muted", colors.muted);
}
