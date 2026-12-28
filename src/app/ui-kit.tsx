import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { PROFILE } from './data';

export type ScreenId = 'home' | 'projets' | 'competences' | 'parcours' | 'apropos' | 'contact';
export type Go = (s: ScreenId) => void;

/* ── RNG déterministe ─────────────────────────────────────── */
export function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Clavier ──────────────────────────────────────────────── */
export function useKeys(map: Record<string, (e: KeyboardEvent) => void>) {
  const ref = useRef(map);
  ref.current = map;
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const fn = ref.current[e.key];
      if (fn) {
        e.preventDefault();
        fn(e);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
}

export function openLink(href?: string) {
  if (!href) return;
  if (href.startsWith('mailto:') || href.startsWith('tel:')) window.location.href = href;
  else window.open(href, '_blank', 'noopener,noreferrer');
}

/* ── Titre en lettres découpées ───────────────────────────── */
const FONTS = [
  "'Anton', sans-serif",
  "'Abril Fatface', serif",
  "'Rubik Mono One', sans-serif",
  "'Bowlby One', sans-serif",
  "'Special Elite', monospace",
  "'Archivo Black', sans-serif",
  "'Permanent Marker', cursive",
];
const SKINS: [string, string][] = [
  ['var(--paper)', 'var(--ink)'],
  ['var(--ink)', 'var(--paper)'],
  ['var(--red)', 'var(--paper)'],
  ['transparent', 'var(--paper)'],
  ['var(--paper)', 'var(--red)'],
  ['var(--ink)', 'var(--red)'],
];

export function Collage({
  text,
  size = 'md',
  seed = 0,
  delay = 0,
  className = '',
}: {
  text: string;
  size?: 'xl' | 'lg' | 'md' | 'sm';
  seed?: number;
  delay?: number;
  className?: string;
}) {
  const letters = useMemo(() => {
    const r = rng(seed * 97 + text.length * 13 + text.charCodeAt(0));
    let prevSkin = -1;
    let prevFont = -1;
    return [...text].map((ch, i) => {
      if (ch === ' ') return null;
      let sk = Math.floor(r() * SKINS.length);
      if (i === 0) sk = r() < 0.5 ? 0 : 2;
      else if (sk === prevSkin) sk = (sk + 1 + Math.floor(r() * 3)) % SKINS.length;
      let f = Math.floor(r() * FONTS.length);
      if (f === prevFont) f = (f + 2) % FONTS.length;
      prevSkin = sk;
      prevFont = f;
      return {
        ch,
        font: FONTS[f],
        skin: SKINS[sk],
        rot: (r() - 0.5) * 14,
        y: (r() - 0.5) * 0.14,
        s: i === 0 ? 1.18 : 0.86 + r() * 0.24,
      };
    });
  }, [text, seed]);

  return (
    <span className={`collage cs-${size} ${className}`} role="img" aria-label={text}>
      {letters.map((l, i) =>
        l ? (
          <span
            key={i}
            aria-hidden
            className={'cl' + (l.skin[0] === 'transparent' ? ' bare' : '')}
            style={
              {
                fontFamily: l.font,
                background: l.skin[0],
                color: l.skin[1],
                '--r': `${l.rot.toFixed(1)}deg`,
                '--y': `${l.y.toFixed(2)}em`,
                '--s': l.s.toFixed(2),
                '--d': `${(delay + i * 0.035).toFixed(3)}s`,
              } as CSSProperties
            }
          >
            {l.ch}
          </span>
        ) : (
          <span key={i} className="gap" />
        ),
      )}
    </span>
  );
}

/* ── Titre d'écran + bouton retour ────────────────────────── */
export function ScreenTitle({
  text,
  go,
  seed = 1,
  size = 'xl',
}: {
  text: string;
  go: Go;
  seed?: number;
  size?: 'xl' | 'lg';
}) {
  return (
    <header className="scr-title">
      <div className="scr-title-row">
        <Collage text={text} size={size} seed={seed} />
        <button className="back-tag" onClick={() => go('home')}>
          ÉCHAP · RETOUR
        </button>
      </div>
      <div className="title-rule" />
    </header>
  );
}

/* ── Verre brisé (panneau d'illustration) ─────────────────── */
export function Shatter({ cx = 60, cy = 32, seed = 7 }: { cx?: number; cy?: number; seed?: number }) {
  const polys = useMemo(() => {
    const r = rng(seed);
    const n = 15;
    const angles = Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2 + (r() - 0.5) * 0.3);
    const radii = [7, 18, 33, 54, 82, 125, 180];
    const pts = radii.map((R) =>
      angles.map((a) => {
        const rr = R * (0.78 + r() * 0.44);
        return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
      }),
    );
    const out: { p: string; fill: string }[] = [];
    const pick = () => {
      const v = r();
      return v < 0.07 ? '#140b0c' : v < 0.3 ? '#a3000f' : v < 0.38 ? '#ff2a36' : 'transparent';
    };
    for (let k = 0; k < n; k++) {
      const k2 = (k + 1) % n;
      out.push({ p: `${cx},${cy} ${pts[0][k]} ${pts[0][k2]}`, fill: pick() });
      for (let j = 0; j < radii.length - 1; j++) {
        out.push({ p: `${pts[j][k]} ${pts[j][k2]} ${pts[j + 1][k2]} ${pts[j + 1][k]}`, fill: pick() });
      }
    }
    return out;
  }, [cx, cy, seed]);

  return (
    <svg className="shatter" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {polys.map((q, i) => (
        <polygon key={i} points={q.p} fill={q.fill} stroke="#0c0a0b" strokeWidth={0.7} strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ── Étoile éclatée concentrique ──────────────────────────── */
export function Burst({
  points = 8,
  rings = 5,
  variant = 'outline',
  className = '',
}: {
  points?: number;
  rings?: number;
  variant?: 'outline' | 'mono';
  className?: string;
}) {
  const star = (s: number) => {
    const out: string[] = [];
    for (let i = 0; i < points * 2; i++) {
      const a = (i * Math.PI) / points - Math.PI / 2;
      const R = (i % 2 ? 23 : 50) * s;
      out.push(`${(Math.cos(a) * R).toFixed(2)},${(Math.sin(a) * R).toFixed(2)}`);
    }
    return out.join(' ');
  };
  return (
    <svg className={`burst ${className}`} viewBox="-52 -52 104 104" aria-hidden>
      {Array.from({ length: rings }, (_, i) => {
        const s = 1 - i / rings;
        return variant === 'mono' ? (
          <polygon key={i} points={star(s)} fill={i % 2 ? 'var(--paper)' : 'var(--ink)'} />
        ) : (
          <polygon key={i} points={star(s)} fill="none" stroke="var(--paper)" strokeWidth={1.6} />
        );
      })}
    </svg>
  );
}

/* ── HUD permanent ────────────────────────────────────────── */
function useClock() {
  const fmt = () =>
    new Date().toLocaleTimeString('fr-FR', { timeZone: 'Africa/Dakar', hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Hud({ screen, go }: { screen: ScreenId; go: Go }) {
  const time = useClock();
  return (
    <>
      <button className="hud-tag hud-tl" onClick={() => go('home')}>
        {PROFILE.tag}
      </button>
      <div className="hud-tag hud-tr">{PROFILE.role}</div>
      <div className="hud-hints" aria-hidden>
        <kbd>{screen === 'projets' ? '↑↓←→' : '↑↓'}</kbd> NAVIGUER
        <kbd className="dark">ENTRÉE</kbd> VALIDER
        <kbd>ÉCHAP</kbd> RETOUR
      </div>
      <div className="hud-clock">
        {time} · {PROFILE.city}
      </div>
      {screen !== 'home' && (
        <button className="hud-back" onClick={() => go('home')}>
          ◀ MENU
        </button>
      )}
    </>
  );
}
