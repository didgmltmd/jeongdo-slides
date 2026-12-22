// 과제 2 · 유속계(홍남선 연구원님): 10월에 받은 첫 과제 문서 → 첫 판(7인치 라즈베리파이 접수대)이 그 자리에서 깨짐(12/4 · 12/11 녹음)
// → 동일하게 방향성 수정(두 번째 판 일곱 단계 → 사진부터 네 단계) → 최종본 → 시연. 과제 1과 같은 짜임이다.
// 화면은 모두 실제 자료(연암공대 V03D-123, 현장 사진, 풍동 CSV 6개)를 넣어 찍었다. 지어낸 자료는 쓰지 않는다.
// 문서 그림은 10월에 받은 '유속계 정도검사 업무 자동화 구상' 3쪽. 접수대 화면은 12월 4일 미팅에서 보여 드린 판이다.

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { asset } from '../config';
import { Opener } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { Bubble, CountUp, EASE, Reveal } from '../ui/motion';
import { Body, Crop, DemoStage, Kicker, Shatter, Step, Title, TurnTitle } from './kit';

function Open() {
  return <Opener section="flow" title="유속계" sub="두 번째로, 홍남선 연구원님의 과제를 말씀드리겠습니다" />;
}

/** 첫 문서에 적힌 업무 다섯 단계와, 단계마다 맡기신 일 */
const BRIEF = [
  { t: '제출서류 확인', m: '기록부 QR로 장비 정보 불러오기' },
  { t: '장비구조 확인 · 사진 촬영', m: '현장 일치 판정 · 기준정보 표시' },
  { t: '장비 설치 · 시험', m: '시험자가 직접 · CSV 6개 생성', manual: true },
  { t: '시험데이터 · 사진 정리', m: 'CSV 6개 자동 계산 · 적합 판정' },
  { t: '성적서 작성 · 시스템 입력', m: '성적서 · Claydox 엑셀 만들기' },
];

/** 요청: 10월에 받은 첫 문서 실물(3쪽). 업무 다섯 단계 → (다음) 단계마다 맡기신 자동화 */
function Ask({ step }: SlideProps) {
  const auto = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <div className="flex items-end justify-between gap-[3rem]">
        <Title text="처음 받은 과제는 *QR로 시작하는 다섯 단계*였습니다" className="text-[3.8rem]" />
        <Reveal delay={0.7} className="mb-[0.5rem] shrink-0 rounded-full bg-surface px-[1.8rem] py-[0.8rem] ring-1 ring-white/5">
          <span className="text-[1.6rem] font-extrabold">10월 · 첫 과제 문서</span>
          <span className="ml-[1rem] text-[1.5rem] font-bold text-sub">실물 3쪽</span>
        </Reveal>
      </div>
      <div className="mt-[2rem] grid flex-1 grid-cols-[34rem_1fr] items-center gap-[2.6rem]">
        {/* 세 쪽을 겹쳐 놓은 실물. 맨 앞이 1쪽 */}
        <div data-overlay className="relative h-[42rem]">
          {[3, 2, 1].map((n, i) => (
            <motion.img
              key={n}
              src={asset(`real/flow_brief${n}.jpg`)}
              alt={`유속계 정도검사 업무 자동화 구상 ${n}쪽`}
              className="absolute top-0 left-0 h-[42rem] w-auto rounded-[0.6rem] shadow-[0_1.4rem_3rem_-0.6rem_rgb(0_0_0/0.7)]"
              style={{ transformOrigin: 'bottom left' }}
              initial={{ opacity: 0, x: 0, y: 40, scale: 1 }}
              animate={{ opacity: n === 1 ? 1 : 0.75, x: `${(n - 1) * 7}%`, y: 0, scale: 1 - (n - 1) * 0.035 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.12 }}
              draggable={false}
            />
          ))}
        </div>
        <div className="flex h-[42rem] flex-col justify-between">
          <div className="grid grid-cols-[1fr_1fr] gap-[1.6rem] px-[0.4rem] text-[1.6rem] font-extrabold">
            <p className="text-sub">하시는 일</p>
            <Step on={auto} y={0}>
              <p className="text-accent">맡겨 주신 자동화</p>
            </Step>
          </div>
          {BRIEF.map((b, i) => (
            <div key={b.t} className="grid grid-cols-[1fr_1fr] gap-[1.6rem]">
              <Step on delay={0.45 + i * 0.1} x={30} y={0} className="flex h-[7rem] items-center gap-[1.3rem] rounded-[1.3rem] bg-surface px-[1.6rem] ring-1 ring-white/5">
                <span className="text-[2rem] font-extrabold text-accent tabular-nums">{i + 1}</span>
                <p className="text-[1.95rem] font-extrabold tracking-[-0.02em] whitespace-nowrap">{b.t}</p>
              </Step>
              <Step on={auto} delay={0.1 + i * 0.12} x={-20} y={0} className={`flex h-[7rem] items-center rounded-[1.3rem] px-[1.6rem] ring-1 ${b.manual ? 'bg-transparent text-sub ring-white/15' : 'bg-accent/12 ring-accent/45'}`}>
                <p className="text-[1.8rem] font-extrabold tracking-[-0.02em] whitespace-nowrap">{b.m}</p>
              </Step>
            </div>
          ))}
        </div>
      </div>
    </Body>
  );
}

/** 첫 판: 라즈베리파이 7인치 접수대(800×480). 테두리는 화면 크기를 알 수 있게 두른 것 */
const F1 = [
  { src: 'old/pi_search.webp', alt: '첫 판 유속계: 7인치 접수대에서 초성으로 기기를 찾는 화면', cap: '7인치 접수대 · 기기 찾기', impact: [0.86, 0.45] as [number, number] },
  { src: 'old/pi_docs.webp', alt: '첫 판 유속계: 7인치 접수대에서 서류를 한 칸씩 대조하는 화면', cap: '7인치 접수대 · 서류 대조', impact: [0.14, 0.45] as [number, number] },
];

/** 라즈베리파이 첫 판 → 그 자리에서 깨지고, 두 미팅에서 들은 말이 남는다 */
function First({ step }: SlideProps) {
  const broken = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <TurnTitle
        on={broken}
        before={{ k: '11월 · 첫 판', t: '유속계의 첫 판은 *7인치 라즈베리파이*였습니다' }}
        after={{ k: '12월 4일 · 12월 11일 미팅', t: '하지만 이것도 *연구원님이 원하신 것이 아니었습니다*' }}
      />
      <div className="relative mt-[2.4rem] flex-1">
        <div className="grid grid-cols-2 gap-[2.4rem]">
          {F1.map((f, i) => (
            <div key={f.src}>
              <Step on delay={0.3 + i * 0.15}>
                <Shatter src={f.src} alt={f.alt} broken={broken} impact={f.impact} ratio={1780 / 1140} />
              </Step>
              <motion.p className="mt-[0.9rem] text-[1.7rem] font-bold text-sub" initial={{ opacity: 0 }} animate={{ opacity: broken ? 0 : 1 }} transition={{ duration: 0.4, delay: broken ? 0 : 0.6 }}>
                {f.cap}
              </motion.p>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-[2.2rem] px-[10rem] pb-[4rem]">
          <Bubble name="연구원님" text="하나로 합쳐서, 하나의 프로그램이 시험 시작부터 다 하고 싶거든요." show={broken} delay={1.6} />
          <Bubble name="연구원님" text="사진을 찍고 … 바로 옆에 있어가지고 … 확인하고 있으면 딱 좋겠어요." show={broken} delay={2.3} />
        </div>
      </div>
    </Body>
  );
}

const SEVEN = ['기기 준비', '기기 찾기', '시험 열기', '확인과 사진', '풍동 결과', '서류 만들기', '발행'];
const FOUR = ['사진', '기기 정보', '풍동 결과', '서류'];

/** 일곱 단계 띠가 네 단계로 줄어든다. 남는 두 단계(풍동 결과 · 서류)는 같은 자리에서 미끄러져 간다 */
function Squash({ on }: { on: boolean }) {
  const items = on
    ? FOUR.map((t) => ({ t, id: t === '서류' ? '서류 만들기' : t }))
    : SEVEN.map((t) => ({ t, id: t }));
  return (
    <LayoutGroup id="flow-squash">
      <div className="flex flex-wrap items-center gap-[0.5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((it, i) => (
            <motion.div
              key={it.id}
              layout
              className="flex items-center gap-[0.5rem]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <motion.span layout className={`rounded-full px-[1.3rem] py-[0.65rem] text-[1.6rem] font-extrabold whitespace-nowrap ${on ? 'bg-accent text-night' : 'bg-raised text-ink'}`}>
                <motion.span layout>{on ? `${i + 1} ${it.t}` : it.t}</motion.span>
              </motion.span>
              {i < items.length - 1 && <span className="text-[1.4rem] text-faint">›</span>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}

/** 바꾼 것 셋. 그림은 최종판 화면의 해당 부분(원본 1600×900 픽셀 기준으로 자름) */
const TURNS = [
  { t: '노트북 한 대 · 프로그램 하나', q: '이거 켜고 저거 켜고, 번거롭잖아요', src: 'flow/i5_filled.jpg', rect: { x: 0, y: 0, w: 1600, h: 900 } },
  { t: '웹캠으로, 화면 안에서 바로', q: '물리적으로 연결해서 바로바로 찍고 싶거든요', src: 'flow/p1_live.jpg', rect: { x: 440, y: 122, w: 1160, h: 652 } },
  { t: '서류 네 개가 나오면 끝', q: '그게 완성되면 끝인 거예요', src: 'flow/d2_report.jpg', rect: { x: 180, y: 112, w: 1412, h: 794 } },
];

/** 과제 1과 똑같이 방향성을 고쳐 다시 만들었다: 일곱 단계가 저절로 네 단계로 줄고, 바꾼 것 셋이 따라온다 */
function Turn() {
  const [fixed, setFixed] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setFixed(true), 1900);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Body tight className="flex flex-col">
      <div className="h-[8.6rem]">
        <Kicker>12월 11일 · 들은 순서대로 재작업</Kicker>
        <Title text="시료채취와 동일하게 *방향성을 수정해 다시 만들었습니다*" className="text-[3.8rem]" />
      </div>
      <Step on delay={0.4} className="mt-[2rem] flex h-[7rem] shrink-0 items-center gap-[2.4rem] rounded-[1.6rem] bg-surface px-[2.4rem] ring-1 ring-white/5">
        <p className="w-[19rem] shrink-0 text-[1.7rem] font-bold text-sub">{fixed ? '최종본 · 네 단계' : '두 번째 판 · 일곱 단계'}</p>
        <Squash on={fixed} />
      </Step>
      <div className="mt-[2rem] grid grid-cols-3 gap-[2rem]">
        {TURNS.map((r, i) => (
          <Step key={r.t} on={fixed} delay={0.6 + i * 0.25} className="overflow-hidden rounded-[1.8rem] bg-surface p-[1.2rem] ring-1 ring-white/5">
            <Crop src={r.src} alt="" rect={r.rect} width={29.6} />
            <div className="px-[0.6rem] pt-[1.4rem] pb-[0.8rem]">
              <p className="text-[2.1rem] leading-[1.25] font-extrabold tracking-[-0.02em]">{r.t}</p>
              <p className="mt-[0.4rem] text-[1.45rem] font-semibold text-sub">“{r.q}”</p>
            </div>
          </Step>
        ))}
      </div>
    </Body>
  );
}

/** 한 단계가 저절로 흘러가는 화면들. ms = 다음 그림까지 머무는 시간. shot 이면 바뀔 때 셔터가 번쩍인다 */
interface Run {
  t: string;
  alt: string;
  frames: { img: string; ms?: number }[];
  /** 다음 단계로 넘어갈 때 누르는 자리(%) */
  next?: [number, number];
  /** 흐르는 동안 커서가 있는 자리(%) */
  hand?: [number, number];
  shot?: boolean;
}

const RUNS: Run[] = [
  {
    t: '사진',
    alt: '사진 단계: 현장 점검표 여섯 칸을 차례로 촬영',
    frames: [1, 2, 3, 4, 5, 6].map((n) => ({ img: `flow/p${n}_live.jpg`, ms: n === 1 ? 1700 : 1000 })).concat({ img: 'flow/p7_full.jpg', ms: 0 }),
    hand: [86.4, 97],
    next: [98.4 - 5, 97],
    shot: true,
  },
  {
    t: '기기 정보',
    alt: '기기 정보 단계: 접수번호와 기기번호를 넣고 기록부 칸을 채움',
    frames: [{ img: 'flow/i1_empty.jpg', ms: 900 }, { img: 'flow/i2_receipt.jpg', ms: 900 }, { img: 'flow/i4_eq_done.jpg', ms: 1100 }, { img: 'flow/i5_filled.jpg' }],
    hand: [28.4, 30.6],
    next: [95.4, 97],
  },
  {
    t: '풍동 결과',
    alt: '풍동 결과 단계: CSV 6개가 차례로 들어와 종합 적합',
    frames: [{ img: 'flow/c0_wait.jpg', ms: 2300 }, ...[1, 2, 3, 4, 5].map((n) => ({ img: `flow/c${n}_in.jpg`, ms: 720 })), { img: 'flow/c6_in.jpg' }],
    next: [96.2, 97],
  },
  {
    t: '서류',
    alt: '서류 단계: 서류 네 개를 차례로 만들고 쪽마다 채워짐',
    frames: [{ img: 'flow/d0_start.jpg', ms: 1500 }, { img: 'flow/d1_make_1.jpg', ms: 1700 }, { img: 'flow/d1_make_2.jpg', ms: 3000 }, { img: 'flow/d1_make_3.jpg', ms: 900 }, { img: 'flow/d3_journal.jpg' }],
    hand: [94.7, 97],
  },
];

/** 풍동 PC 에서 온 CSV 여섯 개(실제 파일 이름에서 접수번호 · 업체를 뺀 것)와, 들어갈 칸의 자리(%) */
const CSV6 = [
  { t: '반복성', s: '요약', x: 17.4, y: 28.4 },
  { t: '반복성', s: 'source', x: 23, y: 28.4 },
  { t: '직선성', s: '요약', x: 17.4, y: 31.8 },
  { t: '직선성', s: 'source', x: 23, y: 31.8 },
  { t: '민감도', s: '요약', x: 17.4, y: 35.1 },
  { t: '민감도', s: 'source', x: 23, y: 35.1 },
];

/** CSV 여섯 개가 아래에 놓였다가, 하나씩 날아가 왼쪽 표의 제 칸에 들어간다. landed = 이미 들어간 개수 */
function CsvDrop({ landed }: { landed: number }) {
  return (
    <motion.div className="absolute inset-0" exit={{ opacity: 0 }}>
      <motion.div
        className="absolute rounded-[1.2rem] bg-night/92 ring-1 ring-white/15"
        style={{ left: '30.5%', top: '74.5%', width: '67.5%', height: '17.5%' }}
        initial={{ opacity: 0, y: 30 }}
        animate={landed >= 6 ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE, delay: landed >= 6 ? 0.3 : 0.5 }}
      />
      {CSV6.map((c, i) => {
        const gone = landed >= i;
        const home = { left: `${32 + i * 10.95}%`, top: '77.5%' };
        // landed 가 i 가 되면 i 번째가 날기 시작하고, 다음 그림(그 칸이 '들어옴')이 뜰 때 닿는다
        const fly = landed === i ? 'next' : gone ? 'in' : 'wait';
        return (
          <motion.div
            key={`${c.t}-${c.s}`}
            className="absolute flex flex-col items-center justify-center rounded-[0.8rem] bg-white text-night shadow-[0_0.8rem_1.8rem_rgb(0_0_0/0.45)]"
            style={{ width: '9.9%', height: '11.5%' }}
            initial={{ ...home, opacity: 0, scale: 0.7 }}
            animate={fly === 'wait' ? { ...home, opacity: 1, scale: 1 } : { left: `${c.x - 4.95}%`, top: `${c.y - 5.75}%`, scale: 0.28, opacity: fly === 'next' ? 1 : 0 }}
            transition={fly === 'wait' ? { duration: 0.4, ease: EASE, delay: 0.7 + i * 0.09 } : fly === 'next' ? { duration: 0.62, ease: [0.5, 0, 0.2, 1], delay: i === 0 ? 1.65 : 0.08 } : { duration: 0.15 }}
          >
            <span className="rounded-[0.3rem] bg-[#1d6f42] px-[0.6rem] text-[1.1rem] font-extrabold text-white">CSV</span>
            <span className="mt-[0.3rem] text-[1.3rem] leading-none font-extrabold whitespace-nowrap">
              {c.t} {c.s}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/** 만들어지는 쪽 위를 덮은 흰 종이가 위에서 아래로 걷히며 내용이 채워진다. 자리는 화면 크기에 대한 백분율 */
function PageFill({ pages, delay = 0.2 }: { pages: { x: number; w: number }[]; delay?: number }) {
  return (
    <>
      {pages.map((p, i) => (
        <div key={i} className="absolute overflow-hidden" style={{ left: `${p.x}%`, width: `${p.w}%`, top: p.w > 22 ? '27.9%' : '39.9%', height: p.w > 22 ? '62.9%' : '50.9%' }}>
          <motion.div className="absolute inset-x-0 bottom-0 h-full bg-white" initial={{ y: '0%' }} animate={{ y: '101%' }} transition={{ duration: 1.5, ease: 'linear', delay: delay + i * 0.35 }}>
            <motion.span className="absolute inset-x-0 top-0 h-[0.35rem] bg-accent shadow-[0_0_1.4rem_0.2rem_var(--accent)]" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.2, delay: delay + i * 0.35 + 1.4 }} />
          </motion.div>
        </div>
      ))}
    </>
  );
}

const REPORT_PAGES = [16.8, 42.9, 69].map((x) => ({ x, w: 25.1 }));
const JOURNAL_PAGES = [13.4, 34.7, 55.9, 77.2].map((x) => ({ x, w: 20.4 }));

/** 실제 프로그램을 쓰듯 흘러가는 화면: 단계가 바뀌면 단추를 누르고, 그 단계의 일이 차례로 일어난다 */
function Play({ at }: { at: number }) {
  const prev = useRef(at);
  const [now, setNow] = useState({ run: at, i: 0 });
  const [tap, setTap] = useState<{ key: number; at: [number, number] } | null>(null);

  useEffect(() => {
    const from = prev.current;
    prev.current = at;
    if (at === from) return;
    if (at < from) {
      setNow({ run: at, i: RUNS[at].frames.length - 1 }); // 되돌아가면 그 단계의 마지막 모습
      return;
    }
    const press = RUNS[from].next;
    if (press) setTap({ key: Date.now(), at: press });
    const t = window.setTimeout(() => setNow({ run: at, i: 0 }), 420);
    return () => window.clearTimeout(t);
  }, [at]);

  const run = RUNS[now.run];
  const last = now.i >= run.frames.length - 1;
  useEffect(() => {
    if (last) return;
    const ms = run.frames[now.i].ms ?? 900;
    const t = window.setTimeout(() => setNow((n) => (n.run === now.run ? { ...n, i: n.i + 1 } : n)), ms);
    const press = run.hand && (run.shot || now.run === 3 ? run.hand : undefined);
    const c = press && (run.shot || now.i === 0) ? window.setTimeout(() => setTap({ key: Date.now(), at: press }), ms - 240) : undefined;
    return () => {
      window.clearTimeout(t);
      if (c) window.clearTimeout(c);
    };
  }, [now, last, run]);

  const frame = run.frames[now.i];
  const hand = last ? (run.next ?? run.hand) : run.hand;
  const isCsv = now.run === 2;
  return (
    <div className="relative overflow-hidden rounded-[1.2rem] bg-[#0b1a2b] shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)] ring-1 ring-white/10" style={{ aspectRatio: '16 / 9' }}>
      <AnimatePresence initial={false}>
        <motion.img key={frame.img} src={asset(frame.img)} alt={run.alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 1, transition: { duration: 0.35 } }} transition={{ duration: 0.28, ease: 'linear' }} />
      </AnimatePresence>
      <div data-overlay className="pointer-events-none absolute inset-0">
        {run.shot && now.i > 0 && <motion.div key={`f${now.i}`} className="absolute bg-white" style={{ left: '27.5%', top: '10.4%', width: '72.5%', height: '79.3%' }} initial={{ opacity: 0.85 }} animate={{ opacity: 0 }} transition={{ duration: 0.4 }} />}
        <AnimatePresence>{isCsv && <CsvDrop key="csv" landed={now.i} />}</AnimatePresence>
        {frame.img === 'flow/d1_make_2.jpg' && <PageFill key="report" pages={REPORT_PAGES} />}
        {frame.img === 'flow/d3_journal.jpg' && <PageFill key="journal" pages={JOURNAL_PAGES} />}
        {tap && (
          <motion.span
            key={tap.key}
            className="absolute h-[5rem] w-[5rem] -translate-x-1/2 -translate-y-1/2 rounded-full ring-[0.3rem] ring-accent"
            style={{ left: `${tap.at[0]}%`, top: `${tap.at[1]}%`, background: 'color-mix(in oklab, var(--accent) 35%, transparent)' }}
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        )}
        {hand && (
          <motion.svg
            viewBox="0 0 24 24"
            className="absolute h-[2.6rem] w-[2.6rem] drop-shadow-[0_0.3rem_0.5rem_rgb(0_0_0/0.5)]"
            initial={{ left: '50%', top: '112%' }}
            animate={{ left: `${hand[0]}%`, top: `${hand[1]}%` }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            aria-hidden="true"
          >
            <path d="M4 2.5v17l4.6-4.2 3 6.6 2.9-1.3-3-6.5 6.3-.4z" fill="#fff" stroke="#0b1a2b" strokeWidth={1.4} strokeLinejoin="round" />
          </motion.svg>
        )}
      </div>
    </div>
  );
}

const GAUGES = [
  { t: '반복성', v: 0.1, max: 2.0 },
  { t: '직선성', v: 0.4, max: 5.0 },
  { t: '설치방향 민감도', v: 0.9, max: 4.0 },
];

const DOCS = [
  { t: '성적서', s: 'Word · PDF' },
  { t: '시험일지', s: '계산용 엑셀' },
  { t: 'rawdata', s: 'CSV 6개 압축' },
  { t: 'Claydox', s: '엑셀 한 줄' },
];

/** 단계마다 오른쪽에 보이는 핵심 하나 */
function StageDetail({ at }: { at: number }) {
  if (at === 0)
    return (
      <div className="flex flex-col gap-[0.8rem]">
        <p className="text-[2.2rem] font-extrabold">현장 점검표 6칸</p>
        <p className="text-[1.55rem] leading-[1.45] font-semibold text-sub">웹캠으로 프로그램 화면 안에서 찍고, 리모컨 한 번에 다음 칸</p>
      </div>
    );
  if (at === 1)
    return (
      <div className="flex flex-col gap-[0.8rem]">
        <p className="text-[2.2rem] font-extrabold">기기번호로 지난 기록</p>
        <p className="text-[1.55rem] leading-[1.45] font-semibold text-sub">접수번호 · 직전 성적서 값만 손으로 넣어요</p>
      </div>
    );
  if (at === 2)
    return (
      <div className="flex flex-col gap-[0.8rem]">
        <p className="text-[1.4rem] font-bold text-sub">CSV 6개가 들어오면 저절로</p>
        {GAUGES.map((g, i) => (
          <div key={g.t}>
            <div className="flex items-baseline justify-between">
              <p className="text-[1.6rem] font-extrabold whitespace-nowrap">{g.t}</p>
              <p className="text-[1.9rem] font-extrabold whitespace-nowrap text-accent tabular-nums">
                <CountUp to={g.v} decimals={1} delay={2.9 + i * 1.45} />%<span className="ml-[0.4rem] text-[1.3rem] text-sub">/ {g.max.toFixed(1)}%</span>
              </p>
            </div>
            <div className="relative mt-[0.4rem] h-[0.9rem] rounded-full bg-white/8">
              <motion.div className="absolute inset-y-0 left-0 rounded-full bg-accent" initial={{ width: 0 }} animate={{ width: `${Math.max((g.v / g.max) * 100, 2)}%` }} transition={{ duration: 0.8, ease: EASE, delay: 2.9 + i * 1.45 }} />
            </div>
          </div>
        ))}
        <motion.p
          className="self-start rounded-[0.8rem] bg-ok px-[1.3rem] py-[0.3rem] text-[1.9rem] font-extrabold text-night"
          initial={{ scale: 1.8, rotate: -8, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 480, damping: 22, delay: 7 }}
        >
          적합
        </motion.p>
      </div>
    );
  return (
    <div className="flex flex-col gap-[0.8rem]">
      <div className="grid grid-cols-2 gap-[0.6rem]">
        {DOCS.map((d, i) => (
          <motion.div key={d.t} className="rounded-[1rem] bg-raised px-[1.1rem] py-[0.7rem]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.6 + i * 0.4 }}>
            <p className="text-[1.6rem] font-extrabold">{d.t}</p>
            <p className="mt-[0.1rem] text-[1.3rem] font-semibold text-sub">{d.s}</p>
          </motion.div>
        ))}
      </div>
      <motion.div className="rounded-[1.2rem] bg-accent/12 px-[1.3rem] py-[0.8rem] ring-1 ring-accent/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        <p className="text-[3rem] leading-none font-extrabold text-accent">
          <CountUp to={14} delay={1} />
          <span className="ml-[0.5rem] text-[1.8rem] text-ink">칸 일치</span>
        </p>
        <p className="mt-[0.4rem] text-[1.3rem] font-semibold text-sub">연구원님 계산용 엑셀 ↔ 프로그램</p>
      </motion.div>
    </div>
  );
}

/** 최종본: 연구원님이 말씀하신 순서 그대로 네 단계. 넘기면 그 단계의 일이 차례로 일어나고(촬영 여섯 번 · CSV 여섯 개 · 서류 네 개), 오른쪽에 핵심이 보인다 */
function Final({ step }: SlideProps) {
  const at = Math.min(step, RUNS.length - 1);
  return (
    <Body tight className="flex flex-col">
      <Title text="유속계도 *원하시는 형식의 프로그램*으로 완성했습니다" className="text-[3.8rem]" />
      <div className="mt-[1.8rem] grid min-h-0 flex-1 grid-cols-[72rem_1fr] items-start gap-[2.4rem]">
        <div>
          <Step on delay={0.2}>
            <Play at={at} />
          </Step>
          <p data-fine-print className="mt-[0.8rem] text-[1.25rem] font-semibold text-faint">
            실제 설치 파일 · 실제 자료 25-123456-01-1
          </p>
        </div>
        <div className="flex flex-col gap-[1rem]">
          <div className="flex flex-col gap-[0.1rem]">
            {RUNS.map((s, i) => (
              <Step key={s.t} on delay={0.4 + i * 0.06} x={20} y={0} className="relative rounded-[1.2rem] px-[1.4rem] py-[0.5rem]">
                {i === at && <motion.span layoutId="flow-final-active" className="absolute inset-0 rounded-[1.2rem] bg-accent/15 ring-1 ring-accent/60" transition={{ type: 'spring', stiffness: 340, damping: 32 }} />}
                <p className={`relative text-[1.9rem] font-extrabold whitespace-nowrap transition-colors duration-300 ${i === at ? 'text-ink' : i < at ? 'text-sub' : 'text-faint'}`}>
                  <span className={`mr-[1rem] tabular-nums ${i === at ? 'text-accent' : ''}`}>{i + 1}</span>
                  {s.t}
                </p>
              </Step>
            ))}
          </div>
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={at} className="rounded-[1.6rem] bg-surface p-[1.5rem] ring-1 ring-white/5" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}>
                <StageDetail at={at} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Body>
  );
}

function DemoSlide() {
  return (
    <>
      <Body className="flex flex-col">
        <Title text="사진 촬영부터 서류까지, *시연으로 보여 드리겠습니다*" className="text-[4rem]" />
        <Reveal delay={0.4} className="mt-[1rem] text-[1.8rem] font-semibold text-sub">
          시연 ② 유속계 · 최종판 설치 파일 · 실제 자료 25-123456-01-1 · 48초
        </Reveal>
      </Body>
      <DemoStage src="videos/flow.mp4" poster="videos/flow.jpg" label="유속계 기능 소개 영상: 카메라 촬영 여섯 장, 기기 정보, 풍동 CSV 여섯 개와 판정, 서류가 채워지는 과정" />
    </>
  );
}

export const FLOW: SlideDef[] = [
  {
    id: 'flow-open',
    section: 'flow',
    opener: true,
    steps: 1,
    notes: '두 번째 과제, 홍남선 연구원님의 유속계입니다.',
    Component: Open,
  },
  {
    id: 'flow-ask',
    section: 'flow',
    title: '요청',
    stage: 'ask',
    steps: 2,
    notes: '유속계는 10월에 홍남선 연구원님 과제로 받은 이 문서에서 시작했습니다. 업무는 다섯 단계입니다. 제출서류를 확인하고, 장비 구조를 보며 사진을 찍고, 풍동에 설치해 시험하고, 데이터를 정리하고, 성적서를 쓰고 시스템에 입력합니다.\n(다음) 이 가운데 시험만 직접 하시고, 나머지를 자동화하는 것이 과제였습니다. 기록부 QR을 스캔하면 장비 정보가 나오고, 그 정보가 성적서와 시스템 입력까지 이어지는 구상이었습니다. 저희가 다시 여쭤봤을 때는 바코드든 QR이든 방식은 상관없다고 답해 주셨습니다.',
    images: [1, 2, 3].map((n) => asset(`real/flow_brief${n}.jpg`)),
    Component: Ask,
  },
  {
    id: 'flow-first',
    section: 'flow',
    title: '처음 만든 것',
    stage: 'first',
    steps: 2,
    notes: '그래서 처음에는 라즈베리파이로 만들었습니다. 시험실에서 인터넷 없이 쓰셔야 하니, 7인치 화면 하나를 접수대로 세워 두고 지난 기기를 찾고 서류를 한 칸씩 맞춰 보는 방식이었습니다. 12월 4일 미팅에서 직접 보여 드린 화면입니다.\n(다음) 하지만 이것도 아니었습니다. 시험 시작부터 끝까지 프로그램 하나로 다 할 수 있었으면 좋겠다고 하셨고, 찍은 사진을 바로 옆에 두고 같이 보면서 확인할 수 있으면 좋겠다고 하셨습니다.',
    images: F1.map((f) => asset(f.src)),
    Component: First,
  },
  {
    id: 'flow-turn',
    section: 'flow',
    title: '방향성 수정',
    stage: 'fix',
    steps: 1,
    notes: '그래서 시료채취와 동일하게, 방향성을 수정해서 재작업했습니다. 라즈베리파이 다음에는 12월 8일에 받은 요청서대로 일곱 단계짜리 두 번째 판을 만들었는데, 녹음을 다시 듣고 그 일곱 단계를 사진부터 시작하는 네 단계로 줄였습니다. 사진, 기기 정보, 풍동 결과, 서류입니다. 그리고 하나의 프로그램이 시험 시작부터 다 하도록 노트북 한 대에 합쳤고, 사진은 웹캠으로 화면 안에서 바로 찍고, 서류 네 개가 나오면 끝나게 했습니다. 요청서에 있던 발행 · 잠금은 뺐습니다.',
    images: TURNS.map((x) => asset(x.src)),
    Component: Turn,
  },
  {
    id: 'flow-final',
    section: 'flow',
    title: '최종본',
    stage: 'done',
    steps: 4,
    notes: '그렇게 나온 유속계 프로그램입니다. 받은 실제 자료인 25-123456-01-1 연암공대 시험으로 진행한 실제 화면입니다. 첫째, 사진. 장비를 설치하면서 현장 점검표 여섯 칸을 웹캠으로 찍고, 리모컨 한 번에 다음 칸으로 넘어갑니다.\n(다음) 둘째, 기기 정보. 기기번호로 지난 기록을 불러오고, 접수번호와 직전 성적서 값만 손으로 넣습니다.\n(다음) 셋째, 풍동 결과. 풍동 PC에서 넘어온 CSV 6개를 넣으면, 하나씩 제 칸에 들어가고 저절로 계산해 허용 기준과 맞춰 봅니다. 이 시험은 반복성 0.1%, 직선성 0.4%, 설치방향 민감도 0.9%로 적합입니다.\n(다음) 넷째, 서류. 서류 4개 만들기를 누르면 성적서, 시험일지, rawdata 압축, Claydox 엑셀 한 줄을 차례로 만듭니다. 쪽마다 값이 채워지고, 시험일지 계산은 연구원님 엑셀과 14칸 모두 같았습니다.',
    images: RUNS.flatMap((r) => r.frames.map((f) => asset(f.img))),
    Component: Final,
  },
  {
    id: 'flow-demo',
    section: 'flow',
    title: '시연',
    stage: 'done',
    steps: 1,
    notes: '유속계 기능 소개 영상입니다(저절로 화면 가득 커지고, 끝나면 돌아옵니다 · K로 멈춤 · 재생). 최종판 설치 파일에 받은 실제 자료 25-123456-01-1 연암공대 시험을 처음부터 넣은 화면입니다. 카메라로 현장 점검표 여섯 칸을 찍는 데서 시작합니다. 찍을 때마다 제 칸에 들어가고 다음 칸으로 넘어갑니다.\n접수번호와 기기번호를 넣고 기록부 칸을 채웁니다. 풍동 CSV 여섯 개를 넣으면 하나씩 제 칸에 들어가고, 저절로 계산해 반복성 0.1%, 직선성 0.4%, 설치방향 민감도 0.9%로 적합입니다.\n서류 4개 만들기를 누르면 성적서에는 넣은 값이, 시험일지에는 풍동 결과와 현장 사진 여섯 장이 제자리에 채워집니다. 마지막으로 과거 데이터 조회에서 이 검사의 결과, 서류, 사진을 한 화면에서 봅니다.',
    Component: DemoSlide,
  },
];
