import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Spartan Movement Landing
 * - Dark, minimalist, full-screen, scroll-driven timeline (no navbar)
 * - R/W/B palette on black for punchy contrast
 * - Parallax layers, hover wobbles, on-enter reveals
 * - CSS-only loader to set the mood
 * - "Orbit" rings around hero to nod at 3D paths
 * - Drop-in slots for images/videos now; upgrade to Three.js/GSAP later
 *
 * How to use:
 * 1) Replace media in the `events` array with your real assets.
 * 2) Adjust copy in the hero + CTA.
 * 3) Deploy as a standalone page or mount into your site shell.
 */

// ---- THEME ----
const palette = {
  bg: "#0B0F14", // deep navy-black
  white: "#F5F7FA",
  blue: "#1F7AE0",
  red: "#FF3B3B",
  mid: "#121825", // card/section bg
};

const events = [
  {
    id: "e1",
    year: "1997",
    title: "Impact — The Beginning",
    subtitle: "Day 1 of a 30-year war.",
    copy:
      "Garage resolve. Hospital lights. A promise to rebuild. This is where the movement starts.",
    poster: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    video: "",
  },
  {
    id: "e2",
    year: "2005",
    title: "Signals: First Surges",
    subtitle: "DIY rigs, static holds, notebooks full of reps.",
    copy:
      "No fluff. Just signals & systems. Every day: one more rep.",
    poster: "https://images.unsplash.com/photo-1596464716121-e3609d4d2a07?q=80&w=1200&auto=format&fit=crop",
    video: "",
  },
  {
    id: "e3",
    year: "2017",
    title: "Garage Zaps",
    subtitle: "EMS experiments go next level.",
    copy:
      "Prototypes, burns, breakthroughs. Iteration over ego.",
    poster: "https://images.unsplash.com/photo-1554473675-699a3bc8c7c4?q=80&w=1200&auto=format&fit=crop",
    video: "",
  },
  {
    id: "e4",
    year: "2025",
    title: "Spinal Spartans",
    subtitle: "The movement gets a banner.",
    copy:
      "Strength. Wealth. Life. Tech. A cathedral of action for long-haul survivors.",
    poster: "https://images.unsplash.com/photo-1581092160607-ee2452de22b4?q=80&w=1200&auto=format&fit=crop",
    video: "",
  },
];

const useParallax = (value, distance) => useTransform(value, [0, 1], [-distance, distance]);

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center" style={{background: palette.bg}}>
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 rounded-full border-4" style={{borderColor: palette.blue, opacity: .4}} />
        <div className="absolute inset-2 rounded-full border-4 animate-spin" style={{borderColor: palette.white, borderTopColor: "transparent"}} />
        <div className="absolute inset-5 rounded-full border-4 animate-[spin_3s_linear_infinite]" style={{borderColor: palette.red, borderLeftColor: "transparent"}} />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
};

const Orbit = ({ progress }) => {
  const rotate = useTransform(progress, [0, 1], [0, 360]);
  const size = 420;
  return (
    <motion.div
      style={{ rotate }}
      className="pointer-events-none absolute" aria-hidden
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        <circle cx={size/2} cy={size/2} r={size/2-4} stroke={palette.blue} strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 10"/>
        <circle cx={size/2} cy={size/2} r={size/2-64} stroke={palette.white} strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="2 8"/>
        <circle cx={size/2} cy={size/2} r={size/2-120} stroke={palette.red} strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="1 6"/>
      </svg>
    </motion.div>
  );
};

const Hero = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const y = useParallax(scrollYProgress, 80);

  return (
    <section ref={targetRef} className="relative min-h-[120vh] flex items-center justify-center overflow-hidden" style={{background: `radial-gradient(1200px 600px at 50% 20%, rgba(31,122,224,.15), transparent 60%), ${palette.bg}`}}>
      {/* Background stars */}
      <div className="absolute inset-0" aria-hidden>
        <div className="pointer-events-none absolute -top-40 left-10 w-72 h-72 rounded-full blur-3xl" style={{background: `${palette.blue}22`}} />
        <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{background: `${palette.red}22`}} />
      </div>

      <motion.div style={{ y }} className="relative flex flex-col items-center text-center px-6">
        <div className="relative mb-12">
          <Orbit progress={scrollYProgress} />
          <motion.div style={{ rotate, scale }} className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl ring-2" 
            animate={{ boxShadow: ["0 0 0 rgba(0,0,0,0)", `0 0 60px ${palette.blue}55`, `0 0 0 rgba(0,0,0,0)`] }} 
            transition={{ duration: 6, repeat: Infinity }}
          >
            {/* Placeholder hero media */}
            <img
              className="w-full h-full object-cover select-none will-change-transform hover:animate-wobble"
              src="https://images.unsplash.com/photo-1514511547113-1cbbd0b3b8a0?q=80&w=1200&auto=format&fit=crop"
              alt="Spartan Movement Hero"
            />
          </motion.div>
        </div>

        <h1 className="max-w-3xl font-extrabold tracking-tight leading-tight text-4xl md:text-6xl" style={{color: palette.white}}>
          Regenerate & Rise
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg" style={{color: `${palette.white}CC`}}>
          30 years of signals, static holds, and relentless experiments—distilled into a movement you can feel as you scroll.
        </p>

        <div className="mt-8 flex items-center gap-4">
          <a href="#timeline" className="group inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold" style={{background: palette.blue, color: palette.white}}>
            Enter the Timeline
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a href="#join" className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold ring-2" style={{color: palette.white, borderColor: palette.red}}>
            Join the Spartans
          </a>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em]" style={{color: `${palette.white}99`}}>
        Scroll
        <div className="mx-auto mt-3 h-8 w-px animate-bounce" style={{background: `${palette.white}66`}} />
      </div>
    </section>
  );
};

const TimelineCard = ({ e, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 65%"] });
  const opacity = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 80, damping: 20 });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [40, 0]), { stiffness: 80, damping: 20 });
  const tilt = (index % 2 === 0) ? "rotate-1" : "-rotate-1";

  return (
    <motion.article
      ref={ref}
      id={e.id}
      style={{ opacity, y }}
      className={`relative grid md:grid-cols-2 gap-10 items-center p-6 md:p-10 rounded-3xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)] ${tilt}`}
    >
      <div className="order-2 md:order-1">
        <h3 className="text-4xl font-extrabold" style={{color: palette.white}}>{e.year}</h3>
        <h4 className="mt-2 text-xl font-semibold" style={{color: palette.blue}}>{e.title}</h4>
        <p className="mt-1 text-sm uppercase tracking-wider" style={{color: `${palette.white}88`}}>{e.subtitle}</p>
        <p className="mt-4 text-base leading-relaxed" style={{color: `${palette.white}CC`}}>{e.copy}</p>
        <div className="mt-6 flex gap-3">
          <a href="#join" className="px-4 py-2 rounded-xl text-sm font-semibold" style={{background: palette.red, color: palette.white}}>Surge</a>
          <a href="#" className="px-4 py-2 rounded-xl text-sm font-semibold ring-2" style={{color: palette.white, borderColor: palette.blue}}>Details</a>
        </div>
      </div>

      <div className="order-1 md:order-2 relative group">
        <div className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: `radial-gradient(400px 180px at 60% 40%, ${palette.blue}33, transparent 60%)`}} />
        <div className="overflow-hidden rounded-2xl ring-1" style={{borderColor: `${palette.white}22`}}>
          {e.video ? (
            <video className="w-full h-full" src={e.video} poster={e.poster} muted playsInline preload="metadata"/>
          ) : (
            <img className="w-full h-full object-cover will-change-transform hover:animate-wobble" src={e.poster} alt={e.title} />
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Timeline = () => {
  return (
    <section id="timeline" className="relative py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px" style={{background: `linear-gradient(${palette.red}, ${palette.blue})`, opacity: .25}} />
      </div>
      <div className="mx-auto max-w-6xl px-6 space-y-20">
        {events.map((e, i) => (
          <TimelineCard key={e.id} e={e} index={i} />
        ))}
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="join" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-4xl text-center px-6">
        <h2 className="text-3xl md:text-5xl font-extrabold" style={{color: palette.white}}>Join the Movement</h2>
        <p className="mt-4 text-lg" style={{color: `${palette.white}CC`}}>
          No fluff. Just high-signal training, ruthless systems, and a community that moves.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#" className="px-6 py-3 rounded-2xl font-semibold" style={{background: palette.blue, color: palette.white}}>Enter Spinal Spartans</a>
          <a href="#" className="px-6 py-3 rounded-2xl font-semibold ring-2" style={{color: palette.white, borderColor: palette.red}}>Get the Playbook</a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-10 text-center text-xs" style={{color: `${palette.white}77`}}>
    © {new Date().getFullYear()} RobCornett.com · Built like a Spartan · R/W/B on Black
  </footer>
);

export default function SpartanMovementLanding() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1200); // mood-setting loader
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.background = palette.bg;
    document.body.style.fontFamily = "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, \"Noto Color Emoji\", \"Apple Color Emoji\"";
    return () => { document.body.style.background = ""; };
  }, []);

  return (
    <div style={{background: palette.bg}}>
      {!loaded && <Loader />}
      <style>{`
        /* Montserrat-esque weight via system stack; swap to Montserrat when deploying */
        :root{ --rc-white:${palette.white}; --rc-blue:${palette.blue}; --rc-red:${palette.red}; --rc-bg:${palette.bg}; --rc-mid:${palette.mid}; }
        .container{ max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .ring-2{ box-shadow: 0 0 0 2px inset currentColor; }
        .hover\:animate-wobble:hover{ animation: wobble .7s ease-in-out; }
        @keyframes wobble{ 0%{transform:rotate(0)} 25%{transform:rotate(1.2deg) scale(1.01)} 50%{transform:rotate(-1.2deg)} 100%{transform:rotate(0)} }
      `}</style>

      <Hero />
      <Timeline />
      <CTA />
      <Footer />
    </div>
  );
}

