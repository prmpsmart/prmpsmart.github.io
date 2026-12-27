import { useEffect, useRef, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { HOLIDAY, Particles } from '../holidays';
import { useSettings } from '../settings-context';
import { load, save } from '../storage';

const GLYPHS: Partial<Record<Particles, string[]>> = {
  snow: ['❄', '❅', '•'],
  petals: ['🌸', '🌷', '🥚', '🐣'],
  hearts: ['❤️', '💛', '🧡'],
  halloween: ['🎃', '🦇', '👻'],
  crescents: ['🌙', '✨', '⭐'],
};
const COLORS = ['#917034', '#D6AF53', '#F3E8D8', '#22c55e', '#38bdf8'];

/** What streaks across the screen every few seconds. */
const FLYERS: Record<string, string> = {
  newyear: '🚀',
  christmas: '🦌🦌🛷🎅',
  easter: '🐇',
  'eid-al-fitr': '🌙✨',
  'eid-al-adha': '🐏✨',
  valentine: '💘',
  workers: '🚧🛠️',
  programmers: '🐛💨👨‍💻',
  independence: '🦅🇳🇬',
  halloween: '🧹🧙',
};

const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  glyph: string;
  phase: number;
  life: number;
  /** One-off pieces (sparks, the opening blast) are removed, not recycled. */
  once?: boolean;
}

/** A light full-screen canvas of seasonal particles that never blocks clicks. */
function Sky({ kind, flyer }: { kind: Particles; flyer: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const small = width < 640;
    const falling = (y: number): Piece => ({
      x: random(0, width),
      y,
      vx: random(-25, 25),
      vy: kind === 'confetti' ? random(80, 170) : random(35, 95),
      size: kind === 'snow' ? random(10, 30) : random(16, 32),
      color: kind === 'snow' ? '#fff' : pick(COLORS),
      glyph: pick(GLYPHS[kind] ?? ['']),
      phase: random(0, Math.PI * 2),
      life: 1,
    });

    const spark = (
      x: number,
      y: number,
      angle: number,
      speed: number,
      color: string,
    ): Piece => ({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: random(2.5, 4.5),
      color,
      glyph: '',
      phase: random(0, Math.PI * 2),
      life: 1,
      once: true,
    });

    /** A two-colour firework with an outer and an inner shell. */
    const burst = (): Piece[] => {
      const x = random(width * 0.1, width * 0.9);
      const y = random(height * 0.1, height * 0.55);
      const [outer, inner] = [pick(COLORS), pick(COLORS)];
      const n = small ? 45 : 80;
      return Array.from({ length: n }, (_, i) => {
        const shell = i % 3 === 0;
        return spark(
          x,
          y,
          (i / n) * Math.PI * 2,
          shell ? random(70, 130) : random(230, 290),
          shell ? inner : outer,
        );
      });
    };

    // Opening blast: confetti cannons from both bottom corners.
    const cannon = (fromRight: boolean): Piece[] =>
      Array.from({ length: small ? 45 : 110 }, () => {
        const angle = random(-1.45, -0.75);
        const p = spark(
          fromRight ? width : 0,
          height,
          fromRight ? -Math.PI - angle : angle,
          random(300, height * 1.5),
          pick(COLORS),
        );
        return { ...p, size: random(8, 14), life: random(1.4, 2.2) };
      });

    const count = small ? 60 : 160;
    let pieces: Piece[] = [
      ...cannon(false),
      ...cannon(true),
      ...(kind === 'fireworks'
        ? []
        : Array.from({ length: count }, () =>
            falling(random(-height, height)),
          )),
    ];
    let nextBurst = 0;
    let last = performance.now();
    let flight = last + 1500;
    let frame = 0;

    const render = (now: number) => {
      // Cap the step so a background tab doesn't jump when it returns.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      if (kind === 'fireworks' && now > nextBurst) {
        pieces.push(...burst());
        if (Math.random() < 0.4) pieces.push(...burst());
        nextBurst = now + random(350, 900);
      }

      for (const p of pieces) {
        const blast = p.once && p.size >= 8;
        if (p.once) {
          p.vy += (blast ? 420 : 70) * dt;
          p.vx *= 0.98;
          p.vy *= 0.98;
          p.life -= dt * (blast ? 0.6 : 0.7);
        } else if (p.y > height + 30) {
          Object.assign(p, falling(-30));
        }
        p.phase += dt * (p.once ? 6 : 1.5);
        p.x += (p.vx + (p.once ? 0 : Math.sin(p.phase) * 35)) * dt;
        p.y += p.vy * dt;

        ctx.globalAlpha = Math.min(Math.max(p.life, 0), 0.9);
        ctx.fillStyle = ctx.strokeStyle = p.color;
        if (p.glyph) {
          ctx.font = `${p.size}px sans-serif`;
          ctx.fillText(p.glyph, p.x, p.y);
        } else if (blast || !p.once) {
          const w = p.once ? p.size : p.size / 3;
          ctx.fillRect(p.x, p.y, w * 0.7, w * Math.cos(p.phase * 2) * 1.4);
        } else {
          // Glowing streak trailing behind the spark.
          ctx.globalCompositeOperation = 'lighter';
          ctx.lineCap = 'round';
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.12, p.y - p.vy * 0.12);
          ctx.stroke();
          ctx.globalCompositeOperation = 'source-over';
        }
      }
      pieces = pieces.filter((p) => !p.once || p.life > 0);

      // The flyer crosses in 7s, then rests for 5s.
      const progress = (now - flight) / 7000;
      if (progress > 1) flight = now + 5000;
      else if (progress > 0) {
        ctx.globalAlpha = 1;
        ctx.font = `${small ? 34 : 56}px sans-serif`;
        const span = ctx.measureText(flyer).width;
        // Emoji face left, so fly right to left.
        ctx.fillText(
          flyer,
          width - progress * (width + span),
          height * 0.24 + Math.sin(progress * 14) * 24,
        );
      }
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [kind, flyer]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] h-full w-full"
    />
  );
}

/** A string of blinking bulbs hung along the top of the ribbon. */
function Lights() {
  return (
    <div
      aria-hidden="true"
      className="flex justify-between overflow-hidden border-t border-white/30 px-1"
    >
      {Array.from({ length: 60 }, (_, i) => {
        const color = COLORS[i % COLORS.length];
        return (
          <span
            key={i}
            className={`bulb mx-1 h-3.5 w-2.5 shrink-0 rounded-b-full rounded-t-sm ${i % 2 ? 'mt-1.5' : 'mt-0.5'}`}
            style={{
              background: color,
              color,
              animationDelay: `${(i % 3) * -0.4}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Greeting ribbon plus animation, shown only during a holiday. */
export default function Festivities() {
  const { t, effects } = useSettings();
  const key = `holiday-dismissed:${HOLIDAY?.id}:${new Date().getFullYear()}`;
  const [dismissed] = useState(() => load(key, false));
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // Closing the ribbon also stops the animation. A preview link ignores that.
  const preview = new URLSearchParams(window.location.search).has('holiday');
  const [closed, setClosed] = useState(false);
  if (!HOLIDAY || closed || (dismissed && !preview)) return null;

  return (
    <>
      <div className="relative z-10">
        <Lights />
      </div>
      <div
        role="status"
        className="festive-ribbon relative z-10 flex items-center gap-3 border-y border-[#D6AF53] px-4 py-4 shadow-[0_0_35px_rgba(214,175,83,0.6)]"
      >
        <span aria-hidden="true" className="float text-3xl">
          {HOLIDAY.emoji}
        </span>
        <p className="flex-1 text-center font-display text-base font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] md:text-xl">
          {t(HOLIDAY.en, HOLIDAY.es)}
        </p>
        <span
          aria-hidden="true"
          className="float hidden text-3xl sm:inline"
          style={{ animationDelay: '-3s' }}
        >
          {HOLIDAY.emoji}
        </span>
        <button
          type="button"
          onClick={() => {
            setClosed(true);
            save(key, true);
          }}
          aria-label={t('Dismiss greeting', 'Cerrar saludo')}
          className="text-white/80 transition hover:text-white"
        >
          <FiX size={18} />
        </button>
      </div>
      {effects && !reducedMotion && (
        <Sky kind={HOLIDAY.particles} flyer={FLYERS[HOLIDAY.id]} />
      )}
    </>
  );
}
