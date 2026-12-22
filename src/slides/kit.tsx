// 슬라이드 공용 틀: 본문 여백, 큰 제목(강조 낱말), 캡션.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { asset, pub } from '../config';
import { EASE, parseAccent } from '../ui/motion';

const NBSP = String.fromCharCode(160);

/**
 * 머리글(위)과 단계 띠(아래)를 피해 본문을 놓는 자리.
 * 1920×1080 판 기준: 좌우 10rem, 위 12rem, 아래 10.5rem 비움.
 * (2026-12-05 주인 "전체적으로 너무 꽉 차, 여유가 필요해" → 좌우 7 → 10, 위 10.5 → 12, 아래 9 → 10.5)
 * 여유는 e2e/density.mjs 로 잰다(장마다 글자 수·가장자리 여백).
 */
export function Body({ children, className = '', tight = false }: { children: ReactNode; className?: string; tight?: boolean }) {
  // tight: 화면 그림이 주인공인 장. 머리글 바로 아래부터 단계 띠 바로 위까지 쓴다
  return <div className={`absolute inset-0 px-[10rem] ${tight ? 'pt-[8.8rem] pb-[9.2rem]' : 'pt-[12rem] pb-[10.5rem]'} ${className}`}>{children}</div>;
}

/**
 * 낱말마다 올라오는 큰 제목. *별표* 사이 글자는 강조색 그라데이션으로 칠한다(조사가 붙어도 된다).
 * 예: "지게차가 과속해도, *아무도 모릅니다.*" / "단톡방에 *같은 질문*이 올라왔습니다"
 */
export function Title({
  text,
  show = true,
  delay = 0.15,
  className = 'text-[4.8rem]',
  stagger = 0.05,
}: {
  text: string;
  show?: boolean;
  delay?: number;
  className?: string;
  stagger?: number;
}) {
  const words = parseAccent(text);
  return (
    <h2 className={`leading-[1.18] font-extrabold tracking-[-0.03em] ${className}`} aria-label={text.replaceAll('*', '')}>
      {words.map((pieces, i) => (
        <span key={`${pieces.map((p) => p.t).join('')}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-top" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={{ y: show ? '0%' : '115%' }}
            transition={{ duration: 0.85, ease: EASE, delay: show ? delay + i * stagger : 0 }}
          >
            {pieces.map((p, j) => (
              <span key={j} className={p.accent ? 'ink-accent' : undefined}>
                {p.t}
              </span>
            ))}
            {i < words.length - 1 ? NBSP : ''}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

/** 단계에 따라 보이고 숨는 블록 */
export function Step({
  on,
  delay = 0,
  y = 26,
  x = 0,
  className = '',
  children,
}: {
  on: boolean;
  delay?: number;
  y?: number | string;
  x?: number | string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={on ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration: 0.7, ease: EASE, delay: on ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

/** 큰 숫자 + 설명 */
export function Stat({ value, unit, label, className = '' }: { value: ReactNode; unit?: string; label: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[6rem] leading-none font-extrabold tracking-[-0.04em]">
        {value}
        {unit && <span className="ml-[0.4rem] text-[2.4rem] font-bold text-sub">{unit}</span>}
      </p>
      <p className="mt-[1rem] text-[1.6rem] font-semibold text-sub">{label}</p>
    </div>
  );
}

/** 그림 밑 작은 출처 표시(일부러 작게 두는 글자라 data-fine-print로 표시한다) */
export function Credit({ children }: { children: ReactNode }) {
  return (
    <p data-fine-print className="absolute right-[10rem] bottom-[6.6rem] text-[1.1rem] text-faint">
      {children}
    </p>
  );
}

// ───────────────────────── 정도현장 덱에서 더한 부품 ─────────────────────────

/** 작은 머리말(제목 위 한 줄) */
export function Kicker({ children, show = true, delay = 0 }: { children: ReactNode; show?: boolean; delay?: number }) {
  return (
    <motion.p
      className="mb-[1.2rem] text-[1.7rem] font-bold text-accent"
      initial={{ opacity: 0, y: 10 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.6, ease: EASE, delay: show ? delay : 0 }}
    >
      {children}
    </motion.p>
  );
}

/** 오른쪽 화살표 */
export function Arrow({ className = 'h-[2.6rem] w-[2.6rem]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 24h34M28 12l12 12-12 12" />
    </svg>
  );
}

/** 화면 위 표시 상자(그림 크기에 대한 백분율) */
export interface Mark {
  n: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** 원본 덱의 픽셀 좌표(표시 너비 W 기준)를 백분율 표시 상자로 바꾼다. 화면 그림은 모두 16:9 */
export function mk(n: number, W: number, left: number, top: number, width: number, height: number): Mark {
  const H = (W * 9) / 16;
  return { n, x: (left / W) * 100, y: (top / H) * 100, w: (width / W) * 100, h: (height / H) * 100 };
}

/**
 * 실제 프로그램 화면. 그림이 바뀌면 겹쳐 바뀌고(빈 틈 없이), 표시 상자는 번호와 함께 튀어나온다.
 * active가 있으면 그 번호만 밝히고 나머지는 흐리게 둔다.
 */
export function Shot({
  src,
  alt,
  marks = [],
  showMarks = true,
  active,
  className = '',
}: {
  src: string;
  alt: string;
  marks?: Mark[];
  showMarks?: boolean;
  active?: number;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-[1.2rem] bg-[#0b1a2b] shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)] ring-1 ring-white/10 ${className}`} style={{ aspectRatio: '16 / 9' }}>
      <AnimatePresence initial={false}>
        <motion.img
          key={src}
          src={asset(src)}
          alt={alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </AnimatePresence>
      <div data-overlay className="absolute inset-0">
        <AnimatePresence>
          {showMarks &&
            marks.map((m, i) => {
              const dim = active !== undefined && active !== m.n;
              return (
                <motion.span
                  key={`${src}-${m.n}`}
                  className="absolute rounded-[0.5rem] ring-[0.25rem] ring-accent"
                  style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%`, background: 'color-mix(in oklab, var(--accent) 12%, transparent)' }}
                  initial={{ opacity: 0, scale: 1.15 }}
                  animate={{ opacity: dim ? 0.25 : 1, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.15 }}
                >
                  <span
                    className={`absolute flex h-[2.4rem] w-[2.4rem] items-center justify-center rounded-full bg-accent text-[1.3rem] font-extrabold text-night shadow-[0_0.4rem_1rem_rgb(0_0_0/0.4)] ${
                      m.y < 8 ? 'top-[0.3rem]' : '-top-[1.2rem]'
                    } ${m.x < 5 ? 'left-[0.3rem]' : '-left-[1.2rem]'}`}
                  >
                    {m.n}
                  </span>
                </motion.span>
              );
            })}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * 비율이 16:9가 아닌 그림(세로로 자른 화면 등). 높이를 채우고 너비는 그림 비율대로, 표시 상자는 그림 크기에 대한 백분율.
 */
export function Still({ src, alt, ratio, marks = [], className = '' }: { src: string; alt: string; ratio: number; marks?: Mark[]; className?: string }) {
  return (
    <div className={`relative h-full overflow-hidden rounded-[0.9rem] bg-white ring-1 ring-white/10 ${className}`} style={{ aspectRatio: String(ratio) }}>
      <img src={asset(src)} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <div data-overlay className="absolute inset-0">
        {marks.map((m, i) => (
          <motion.span
            key={m.n}
            className="absolute rounded-[0.5rem] ring-[0.25rem] ring-accent"
            style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%`, background: 'color-mix(in oklab, var(--accent) 12%, transparent)' }}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.15 }}
          >
            <span className="absolute top-[0.4rem] left-[0.4rem] flex h-[2.4rem] w-[2.4rem] items-center justify-center rounded-full bg-accent text-[1.3rem] font-extrabold text-night shadow-[0_0.4rem_1rem_rgb(0_0_0/0.4)]">{m.n}</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/**
 * 화면 그림의 한 부분만 크게 보여 준다. rect는 원본 그림(nat) 픽셀 기준, width는 보여 줄 너비(rem).
 */
export function Crop({
  src,
  alt,
  rect,
  width,
  nat = [1600, 900],
  className = '',
}: {
  src: string;
  alt: string;
  rect: { x: number; y: number; w: number; h: number };
  width: number;
  nat?: [number, number];
  className?: string;
}) {
  const k = width / rect.w;
  return (
    <div className={`relative overflow-hidden rounded-[1rem] bg-white ring-1 ring-white/15 ${className}`} style={{ width: `${width}rem`, height: `${rect.h * k}rem` }}>
      <img
        src={asset(src)}
        alt={alt}
        draggable={false}
        className="absolute max-w-none"
        style={{ width: `${nat[0] * k}rem`, height: `${nat[1] * k}rem`, left: `${-rect.x * k}rem`, top: `${-rect.y * k}rem` }}
      />
    </div>
  );
}

/** 번호 붙은 설명 한 줄(화면 표시 상자와 짝) */
export function Callout({ n, title, sub, on = true, dim = false, delay = 0 }: { n: number | string; title: string; sub?: string; on?: boolean; dim?: boolean; delay?: number }) {
  return (
    <motion.div
      className="flex items-start gap-[1.4rem] rounded-[1.6rem] bg-surface p-[1.8rem] ring-1 ring-white/5"
      initial={{ opacity: 0, y: 20 }}
      animate={on ? { opacity: dim ? 0.35 : 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: EASE, delay: on ? delay : 0 }}
    >
      <span className="flex h-[3rem] w-[3rem] shrink-0 items-center justify-center rounded-full bg-accent text-[1.5rem] font-extrabold text-night">{n}</span>
      <div className="min-w-0">
        <p className="text-[2.1rem] leading-[1.3] font-extrabold tracking-[-0.02em]">{title}</p>
        {sub && <p className="mt-[0.4rem] text-[1.6rem] leading-[1.4] font-semibold text-sub">{sub}</p>}
      </div>
    </motion.div>
  );
}

const IN_PRESENTER = new URLSearchParams(window.location.search).has('presenter');

/** 장 안에서 영상이 놓이는 자리(rem, 판 120 × 67.5 기준) */
const DEMO_BOX = { left: 28.4, top: 21.2, width: 63.2, height: 35.55 };

/**
 * 시연 영상. 장이 열리면 제자리에 잠깐 보였다가 판 전체로 커지며 재생되고, 끝나면 제자리로 돌아온다.
 * - 판 전체로 커진 동안에는 머리글 · 단계 띠 · 쪽 번호를 숨긴다(styles.css 의 data-immersive).
 * - K 키나 영상을 눌러 멈추고 다시 튼다. 발표자 창 미리보기에서는 첫 화면만 보인다.
 * - 장(Body) 바로 옆에 둔다. 움직이는 상자(Step 등) 안에 넣으면 자리가 어긋난다.
 */
export function DemoStage({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || IN_PRESENTER) return;
    v.currentTime = 0;
    const t = window.setTimeout(() => {
      setFull(true);
      void v.play().catch(() => undefined);
    }, 1100);
    const onEnd = () => setFull(false);
    v.addEventListener('ended', onEnd);
    return () => {
      window.clearTimeout(t);
      v.removeEventListener('ended', onEnd);
    };
  }, []);

  // 판 전체로 커진 동안 고정 요소를 숨긴다
  useEffect(() => {
    if (IN_PRESENTER) return;
    const canvas = video.current?.closest<HTMLElement>('.deck-canvas');
    if (!canvas) return;
    if (full) canvas.dataset.immersive = '1';
    else delete canvas.dataset.immersive;
    return () => {
      delete canvas.dataset.immersive;
    };
  }, [full]);

  const box = full ? { left: '0rem', top: '0rem', width: '120rem', height: '67.5rem', borderRadius: '0rem' } : { left: `${DEMO_BOX.left}rem`, top: `${DEMO_BOX.top}rem`, width: `${DEMO_BOX.width}rem`, height: `${DEMO_BOX.height}rem`, borderRadius: '1.4rem' };
  return (
    <motion.div
      data-overlay
      className="absolute z-30 overflow-hidden bg-black shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)] ring-1 ring-white/10"
      initial={{ ...box, opacity: 0 }}
      animate={{ ...box, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], opacity: { duration: 0.6, delay: 0.3 } }}
    >
      <video
        ref={video}
        data-demo
        src={pub(src)}
        poster={pub(poster)}
        muted
        playsInline
        preload={IN_PRESENTER ? 'none' : 'auto'}
        onClick={(e) => {
          const v = e.currentTarget;
          if (v.ended) {
            v.currentTime = 0;
            setFull(true);
            void v.play().catch(() => undefined);
          } else if (v.paused) void v.play().catch(() => undefined);
          else v.pause();
        }}
        className="h-full w-full object-contain"
        aria-label={label}
      />
    </motion.div>
  );
}

/** 0 이상 1 미만의 난수를 차례로 내는 함수(같은 씨앗이면 늘 같은 모양) */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const IMPACT: [number, number] = [0.62, 0.42];

/**
 * 화면 그림이 유리처럼 깨져 흩어진다(미팅에서 예상이 깨지는 순간).
 * 그림을 삼각 조각으로 나눠 두었다가, broken 이 켜지면 금이 가고 → 부딪힌 자리(impact)에서 바깥으로 떨어진다.
 */
export function Shatter({ src, alt, broken, impact = IMPACT, ratio = 16 / 9, className = '' }: { src: string; alt: string; broken: boolean; impact?: [number, number]; ratio?: number; className?: string }) {
  const shards = useMemo(() => {
    const rnd = seeded(20261211);
    const cols = 8;
    const rows = 5;
    const pts: [number, number][][] = [];
    for (let r = 0; r <= rows; r++) {
      pts.push([]);
      for (let c = 0; c <= cols; c++) {
        const edgeX = c === 0 || c === cols;
        const edgeY = r === 0 || r === rows;
        pts[r].push([(c + (edgeX ? 0 : (rnd() - 0.5) * 0.7)) / cols, (r + (edgeY ? 0 : (rnd() - 0.5) * 0.7)) / rows]);
      }
    }
    const out: { clip: string; dx: number; dy: number; rot: number; delay: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = pts[r][c];
        const b = pts[r][c + 1];
        const d = pts[r + 1][c + 1];
        const e = pts[r + 1][c];
        const tris = rnd() > 0.5 ? [[a, b, d], [a, d, e]] : [[a, b, e], [b, d, e]];
        for (const tri of tris) {
          const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
          const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
          const vx = cx - impact[0];
          const vy = cy - impact[1];
          const dist = Math.hypot(vx, vy);
          out.push({
            clip: `polygon(${tri.map((p) => `${(p[0] * 100).toFixed(2)}% ${(p[1] * 100).toFixed(2)}%`).join(', ')})`,
            dx: (vx / (dist + 0.08)) * (22 + rnd() * 26),
            dy: (vy / (dist + 0.08)) * (14 + rnd() * 18) + 55 + rnd() * 45,
            rot: (rnd() - 0.5) * 150,
            delay: dist * 0.32,
          });
        }
      }
    }
    return out;
  }, [impact]);
  const url = `url(${asset(src)})`;
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: String(ratio) }} role="img" aria-label={alt}>
      {shards.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{ clipPath: s.clip, backgroundImage: url, backgroundSize: '100% 100%' }}
          initial={false}
          animate={
            broken
              ? { x: ['0%', `${s.dx * 0.035}%`, `${s.dx}%`], y: ['0%', `${(s.dy - 55) * 0.03}%`, `${s.dy}%`], rotate: [0, s.rot * 0.02, s.rot], opacity: [1, 1, 0] }
              : { x: '0%', y: '0%', rotate: 0, opacity: 1 }
          }
          transition={broken ? { duration: 1.7, times: [0, 0.22, 1], ease: ['easeOut', 'easeIn'], delay: s.delay } : { duration: 0.5, ease: EASE }}
        />
      ))}
      {/* 깨지기 전에는 온전한 한 장이 조각을 덮는다. 조각만 맞붙여 두면 아이패드에서 이음새가 금처럼 비친다 */}
      <motion.div
        data-whole
        className="absolute inset-0"
        style={{ backgroundImage: url, backgroundSize: '100% 100%' }}
        initial={false}
        animate={{ opacity: broken ? 0 : 1 }}
        transition={{ duration: 0, delay: broken ? 0 : 0.5 }}
      />
    </div>
  );
}

/** 뒤집히는 제목: 같은 자리에서 앞 제목이 빠지고 뒤 제목이 올라온다(처음 만든 것이 깨지는 장에서 두 과제가 함께 쓴다) */
export function TurnTitle({ on, before, after }: { on: boolean; before: { k: string; t: string }; after: { k: string; t: string } }) {
  const now = on ? after : before;
  return (
    <div className="relative h-[8.6rem]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={on ? 'after' : 'before'} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
          <Kicker>{now.k}</Kicker>
          <Title text={now.t} delay={on ? 0.5 : 0.15} className="text-[3.8rem]" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** 조작 화면 한 장: 그림과, 이 화면에서 누를 자리(그림 크기에 대한 백분율) */
export interface OpScreen {
  img: string;
  alt: string;
  click?: [number, number];
}

/**
 * 실제 프로그램을 조작하듯 넘어가는 화면.
 * 커서가 이 화면에서 누를 자리에 가 있다가, 다음으로 넘기면 그 자리를 '딸깍' 누르고 다음 화면이 열린다.
 */
export function Operate({ screens, at, className = '' }: { screens: OpScreen[]; at: number; className?: string }) {
  const prev = useRef(at);
  const [shown, setShown] = useState(at);
  const [click, setClick] = useState<{ key: number; at: [number, number] } | null>(null);

  useEffect(() => {
    const from = prev.current;
    prev.current = at;
    if (at === from) return;
    const pressed = at > from ? screens[from]?.click : undefined;
    if (!pressed) {
      setShown(at);
      return;
    }
    // 앞으로: 먼저 누르고, 잠깐 뒤 화면이 바뀐다
    setClick({ key: Date.now(), at: pressed });
    const t = window.setTimeout(() => setShown(at), 380);
    return () => window.clearTimeout(t);
  }, [at, screens]);

  const target = screens[shown]?.click ?? screens[shown - 1]?.click ?? [50, 60];
  return (
    <div className={`relative overflow-hidden rounded-[1.2rem] bg-[#0b1a2b] shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)] ring-1 ring-white/10 ${className}`} style={{ aspectRatio: '16 / 9' }}>
      <AnimatePresence initial={false}>
        <motion.img
          key={screens[shown].img}
          src={asset(screens[shown].img)}
          alt={screens[shown].alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        />
      </AnimatePresence>
      <div data-overlay className="pointer-events-none absolute inset-0">
        {click && (
          <motion.span
            key={click.key}
            className="absolute h-[5rem] w-[5rem] -translate-x-1/2 -translate-y-1/2 rounded-full ring-[0.3rem] ring-accent"
            style={{ left: `${click.at[0]}%`, top: `${click.at[1]}%`, background: 'color-mix(in oklab, var(--accent) 35%, transparent)' }}
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        )}
        <motion.div
          className="absolute"
          initial={{ left: '50%', top: '112%' }}
          animate={{ left: `${target[0]}%`, top: `${target[1]}%` }}
          transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1], delay: 0.55 }}
        >
          <motion.svg
            key={click?.key ?? 'rest'}
            viewBox="0 0 24 24"
            className="h-[2.6rem] w-[2.6rem] drop-shadow-[0_0.3rem_0.5rem_rgb(0_0_0/0.5)]"
            initial={click ? { scale: 0.78 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            style={{ transformOrigin: '15% 10%' }}
            aria-hidden="true"
          >
            <path d="M4 2.5v17l4.6-4.2 3 6.6 2.9-1.3-3-6.5 6.3-.4z" fill="#fff" stroke="#0b1a2b" strokeWidth={1.4} strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </div>
    </div>
  );
}

/** 미팅에서 들은 말(12/11 녹음 받아쓰기에서 옮김) */
export function Heard({ children, who = '연구원님', when = '12월 11일 미팅', show = true, delay = 0, className = '' }: { children: ReactNode; who?: string; when?: string; show?: boolean; delay?: number; className?: string }) {
  return (
    <motion.figure
      className={`relative rounded-[2rem] rounded-bl-[0.5rem] bg-raised p-[2.6rem] ring-1 ring-white/10 ${className}`}
      style={{ transformOrigin: 'bottom left' }}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28, delay: show ? delay : 0 }}
    >
      <span data-overlay aria-hidden="true" className="absolute -top-[1.6rem] left-[2rem] text-[7rem] leading-none font-extrabold text-accent">
        “
      </span>
      <blockquote className="text-[2.5rem] leading-[1.45] font-extrabold tracking-[-0.02em]">{children}</blockquote>
      <figcaption className="mt-[1.6rem] text-[1.5rem] font-bold text-sub">
        {who} · {when}
      </figcaption>
    </motion.figure>
  );
}
