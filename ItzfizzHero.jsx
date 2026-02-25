
"use client";

import { useEffect, useRef } from "react";

const CarSVG = ({ accentColor = "#c8ff00", className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 900 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="450" cy="395" rx="340" ry="18" fill="rgba(0,0,0,0.6)" />
    <path d="M100 310 Q90 310 85 300 L80 270 Q78 255 100 252 L800 252 Q822 255 820 270 L815 300 Q810 310 800 310 Z" fill="#1a1a22" />
    <path d="M220 252 Q230 200 260 175 L350 148 Q390 138 450 136 Q510 138 550 148 L640 175 Q670 200 680 252 Z" fill="#222230" />
    <path d="M265 252 Q272 205 295 182 L360 158 Q400 148 450 146 Q492 153 530 163 L605 182 Q628 205 635 252 Z" fill="#2a2a38" />
    <path d="M285 248 Q295 208 318 185 L370 163 Q408 153 450 151 Q492 153 530 163 L582 185 Q605 208 615 248 Z" fill="#0a1520" opacity="0.85" />
    <path d="M220 248 L255 215 Q268 205 285 248 Z" fill="#0a1520" opacity="0.7" />
    <path d="M635 248 L665 215 Q678 205 680 248 Z" fill="#0a1520" opacity="0.7" />
    <line x1="380" y1="252" x2="380" y2="310" stroke="#111118" strokeWidth="2" />
    <line x1="520" y1="252" x2="520" y2="310" stroke="#111118" strokeWidth="2" />
    <path d="M80 280 Q70 280 65 265 L60 252 Q58 240 80 240 L100 240 L100 280 Z" fill="#15151e" />
    <path d="M820 280 Q830 280 835 265 L840 252 Q842 240 820 240 L800 240 L800 280 Z" fill="#15151e" />
    <ellipse cx="78" cy="258" rx="12" ry="6" fill={accentColor} opacity="0.9" />
    <ellipse cx="78" cy="258" rx="8" ry="4" fill="white" />
    <rect x="820" y="252" width="16" height="24" rx="3" fill="#ff4d00" opacity="0.85" />
    {[220, 680].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy="312" r="48" fill="#0d0d12" stroke="#2a2a38" strokeWidth="3" />
        <circle cx={cx} cy="312" r="34" fill="#111118" />
        <circle cx={cx} cy="312" r="22" fill="#1a1a24" />
        <circle cx={cx} cy="312" r="8" fill={accentColor} />
        <line x1={cx} y1="278" x2={cx} y2="346" stroke="#2a2a38" strokeWidth="2.5" />
        <line x1={cx - 34} y1="312" x2={cx + 34} y2="312" stroke="#2a2a38" strokeWidth="2.5" />
        <line x1={cx - 24} y1={312 - 24} x2={cx + 24} y2={312 + 24} stroke="#2a2a38" strokeWidth="2.5" />
        <line x1={cx + 24} y1={312 - 24} x2={cx - 24} y2={312 + 24} stroke="#2a2a38" strokeWidth="2.5" />
      </g>
    ))}
    <path d="M100 255 L800 255" stroke={accentColor} strokeWidth="1.5" opacity="0.3" />
    <path d="M180 230 L195 225 L198 240 L183 243 Z" fill="#1a1a22" />
    <path d="M720 230 L705 225 L702 240 L717 243 Z" fill="#1a1a22" />
  </svg>
);

// ─── Stats data ───────────────────────────────────────────────────────────────
const STATS = [
  { number: "58%", desc: "Increase in pick-up point use" },
  { number: "23%", desc: "Decrease in customer phone calls" },
  { number: "27%", desc: "Boost in repeat ride bookings" },
  { number: "40%", desc: "Reduction in wait time variance" },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function ItzfizzHero() {
  const carRef      = useRef(null);
  const glowRef     = useRef(null);
  const solidRef    = useRef(null);
  const taglineRef  = useRef(null);
  const statsRef    = useRef([]);
  const hintRef     = useRef(null);
  const trackRef    = useRef(null);
  const car2Ref     = useRef(null);
  const labelRef    = useRef(null);
  const heroRef     = useRef(null);
  const navRef      = useRef(null);

  useEffect(() => {
    // Lazy-load GSAP so SSR doesn't break
    let ScrollTrigger, gsap;
    (async () => {
      const mod = await import("gsap");
      gsap = mod.gsap || mod.default;
      const stMod = await import("gsap/ScrollTrigger");
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // ── Intro ────────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl
        .fromTo(navRef.current, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.7 }, 0)
        .fromTo(
          solidRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power2.inOut" },
          0.3
        )
        .to(carRef.current, { x: 0, scale: 1, rotation: 0, duration: 1.2, ease: "expo.out" }, 0.5)
        .to(glowRef.current, { opacity: 1, duration: 1.4 }, 0.8)
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.6 }, 1.2)
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 1.4)
        .to(hintRef.current, { opacity: 1, duration: 0.5 }, 1.9);

      // ── Hero scroll parallax ──────────────────────────
      gsap.to(carRef.current, {
        x: "-35vw", y: "-8vh", scale: 0.75, rotation: -4, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.2 },
      });

      gsap.to(solidRef.current, {
        opacity: 0, y: -40, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "60% top", scrub: 0.8 },
      });

      gsap.to(taglineRef.current, {
        opacity: 0, y: -20, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "40% top", scrub: 0.6 },
      });

      gsap.to(glowRef.current, {
        scale: 1.6, opacity: 0, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1 },
      });

      // ── Pinned scroll track ───────────────────────────
      gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          pin: "#scroll-sticky",
        },
      })
        .fromTo(car2Ref.current, { x: "-100vw", rotation: -5, scale: 0.7 }, { x: "0vw", rotation: 0, scale: 1, duration: 1, ease: "power2.out" })
        .to(labelRef.current, { opacity: 1, x: 0, duration: 0.4 }, 0.3)
        .to(car2Ref.current, { x: "30vw", rotation: 3, scale: 1.1, duration: 0.8, ease: "power1.in" }, 0.9)
        .to(labelRef.current, { opacity: 0, duration: 0.25 }, 1.2)
        .to(car2Ref.current, { x: "130vw", rotation: 6, scale: 0.8, duration: 0.7, ease: "power2.in" }, 1.3);
    })();

    return () => {
      // cleanup
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) =>
        ScrollTrigger?.getAll().forEach((t) => t.kill())
      );
    };
  }, []);

  // Mouse parallax
  const handleMouseMove = (e) => {
    if (!carRef.current || !glowRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width  - 0.5;
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;
    import("gsap").then(({ gsap }) => {
      gsap.to(carRef.current,  { x: cx * 28, y: cy * 14, duration: 0.9, ease: "power1.out", overwrite: "auto" });
      gsap.to(glowRef.current, { x: cx * 40, y: cy * 20, duration: 1.1, ease: "power1.out" });
    });
  };

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400&display=swap');
        :root {
          --accent: #c8ff00;
          --accent2: #ff4d00;
          --muted: #5a5860;
          --bg: #060608;
        }
        body { background: var(--bg); overflow-x: hidden; cursor: none; }
        .font-display { font-family: 'Bebas Neue', sans-serif; }
        .font-body    { font-family: 'DM Sans', sans-serif; }
        .headline-ghost { -webkit-text-stroke: 1px rgba(240,237,230,0.18); color: transparent; }
        .headline-clip  { clip-path: inset(0 100% 0 0); }
        .stat-bar::before {
          content:''; display:block; width:0; height:2px;
          background:var(--accent); margin-bottom:16px;
          transition: width .4s ease;
        }
        .stat-bar:hover::before { width:32px; }
        @keyframes scrollPulse {
          0%,100% { opacity:.3; transform:scaleY(1); }
          50%      { opacity:1;  transform:scaleY(1.1); }
        }
        .scroll-line { animation: scrollPulse 1.8s ease-in-out infinite; }
      `}</style>

      {/* Nav */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5"
        style={{ opacity: 0 }}
      >
        <div className="font-display text-2xl tracking-widest" style={{ color: "var(--accent)" }}>
          ITZFIZZ
        </div>
        <ul className="flex gap-8 list-none">
          {["Products", "Studio", "Journal", "Contact"].map((l) => (
            <li key={l}>
              <a
                href="#"
                className="font-body text-xs tracking-widest uppercase transition-colors"
                style={{ color: "var(--muted)" }}
                onMouseEnter={(e) => (e.target.style.color = "#f0ede6")}
                onMouseLeave={(e) => (e.target.style.color = "var(--muted)")}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden"
        style={{ height: "100vh", minHeight: 600, display: "grid", gridTemplateRows: "1fr auto" }}
        onMouseMove={handleMouseMove}
      >
        {/* Noise grain */}
        <div className="absolute inset-0 pointer-events-none z-[1]" style={{ opacity: 0.35, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")" }} />

        {/* Glow blob */}
        <div
          ref={glowRef}
          className="absolute pointer-events-none z-[4] rounded-full"
          style={{
            width: "55vw", height: "40vh",
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(ellipse, rgba(200,255,0,0.06) 0%, transparent 70%)",
            opacity: 0,
          }}
        />

        {/* Car */}
        <div className="absolute inset-0 flex items-center justify-center z-[5] pointer-events-none">
          <CarSVG
            ref={carRef}
            className="w-[clamp(400px,65vw,900px)] h-auto"
            style={{
              willChange: "transform",
              filter: "drop-shadow(0 40px 80px rgba(200,255,0,0.12)) drop-shadow(0 0 1px rgba(200,255,0,0.3))",
              transform: "translateX(120%) scale(0.88) rotate(2deg)",
            }}
          />
        </div>

        {/* Headline */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-[10]"
          style={{ whiteSpace: "nowrap" }}
        >
          <div className="relative">
            {/* Ghost outline */}
            <div
              className="font-display headline-ghost select-none"
              style={{ fontSize: "clamp(56px,10vw,140px)", letterSpacing: "0.35em", lineHeight: 1 }}
            >
              W E L C O M E &nbsp; I T Z F I Z Z
            </div>
            {/* Solid fill with clip reveal */}
            <div
              ref={solidRef}
              className="font-display absolute inset-0 headline-clip"
              style={{
                fontSize: "clamp(56px,10vw,140px)",
                letterSpacing: "0.35em",
                lineHeight: 1,
                color: "#f0ede6",
              }}
            >
              W E L C O M E &nbsp; I T Z F I Z Z
            </div>
          </div>
          <div
            ref={taglineRef}
            className="font-body mt-3 text-xs uppercase tracking-[0.5em]"
            style={{ color: "var(--muted)", opacity: 0, transform: "translateY(10px)" }}
          >
            Next-Generation Mobility Platform
          </div>
        </div>

        {/* Stats */}
        <div
          className="relative z-[20] grid grid-cols-4 mt-auto"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {STATS.map((s, i) => (
            <div
              key={i}
              ref={(el) => (statsRef.current[i] = el)}
              className="stat-bar px-10 py-7 font-body"
              style={{
                borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
                opacity: 0,
                transform: "translateY(24px)",
              }}
            >
              <div
                className="font-display"
                style={{ fontSize: "clamp(36px,5vw,64px)", lineHeight: 1, color: "var(--accent)", letterSpacing: "0.02em" }}
              >
                {s.number}
              </div>
              <div
                className="mt-2 text-xs uppercase tracking-widest leading-relaxed"
                style={{ color: "var(--muted)", maxWidth: 160 }}
              >
                {s.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          ref={hintRef}
          className="absolute bottom-28 right-12 z-[20] flex flex-col items-center gap-2"
          style={{ opacity: 0 }}
        >
          <span
            className="font-body text-[10px] tracking-[0.3em] uppercase"
            style={{ color: "var(--muted)", writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <div
            className="scroll-line w-px h-12"
            style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
          />
        </div>
      </section>

      {/* Section 2 */}
      <section
        className="flex items-center justify-center py-32 px-12"
        style={{ minHeight: "100vh", background: "#0d0d12" }}
      >
        <div className="max-w-3xl text-center">
          <div
            className="font-body text-[11px] tracking-[0.4em] uppercase mb-6"
            style={{ color: "var(--accent)" }}
          >
            The Platform
          </div>
          <h2
            className="font-display mb-8"
            style={{ fontSize: "clamp(40px,7vw,100px)", letterSpacing: "0.08em", lineHeight: 0.95, color: "#f0ede6" }}
          >
            RIDE THE<br />FUTURE
          </h2>
          <p className="font-body text-base leading-relaxed mx-auto" style={{ color: "var(--muted)", maxWidth: 560 }}>
            ITZFIZZ reimagines urban mobility with intelligent routing, seamless pick-up management, and real-time analytics that keep every journey smooth.
          </p>
          <div className="mt-8 mx-auto" style={{ width: 64, height: 2, background: "var(--accent2)" }} />
        </div>
      </section>

      {/* Pinned scroll track */}
      <div ref={trackRef} style={{ height: "300vh", position: "relative" }}>
        <div
          id="scroll-sticky"
          className="overflow-hidden flex items-center justify-center"
          style={{ position: "sticky", top: 0, height: "100vh" }}
        >
          <div
            ref={labelRef}
            className="absolute font-display z-10"
            style={{
              top: "50%", left: "10vw",
              transform: "translateY(-50%)",
              fontSize: "clamp(28px,4vw,56px)",
              letterSpacing: "0.06em",
              lineHeight: 1.1,
              color: "#f0ede6",
              opacity: 0,
            }}
          >
            <span style={{ color: "var(--accent)" }}>PERFORMANCE</span>
            <br />REDEFINED
          </div>
          <CarSVG
            ref={car2Ref}
            accentColor="#ff4d00"
            className="absolute"
            style={{
              width: "clamp(340px,55vw,800px)",
              filter: "drop-shadow(0 30px 70px rgba(255,77,0,0.2))",
              willChange: "transform",
              transform: "translateX(-100vw) scale(0.7) rotate(-5deg)",
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-center" style={{ height: "50vh", background: "var(--bg)" }}>
        <p
          className="font-display"
          style={{ fontSize: "clamp(32px,6vw,80px)", letterSpacing: "0.3em", color: "var(--muted)", opacity: 0.2 }}
        >
          ITZFIZZ
        </p>
      </footer>
    </>
  );
}
