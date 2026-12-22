// 여는 말: 표지 → 팀 → 받은 과제 → 오늘의 길(로드맵) → 두 과제 공통 원칙
// 현장의 문제(사진을 보며 옮겨 적기)는 과제 1 이야기라 과제 1 구역의 '요청' 맨 앞에 놓는다(PROBLEM → sample.tsx)

import { AnimatePresence, motion } from 'motion/react';
import { asset, CONFIG } from '../config';
import { Roadmap } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { Chip, EASE, Reveal, Words } from '../ui/motion';
import { Arrow, Body, Kicker, Shot, Step, Title } from './kit';

function Logos({ delay = 0 }: { delay?: number }) {
  return (
    <Reveal delay={delay} className="inline-flex items-center gap-[2rem] rounded-[1.2rem] bg-white px-[2rem] py-[1.2rem]">
      <img src={asset('logo/ktl.png')} alt="한국산업기술시험원" className="h-[2.6rem] w-auto" />
      <span className="h-[2.4rem] w-px bg-night/20" />
      <img src={asset('logo/yonam.png')} alt="연암공과대학교" className="h-[2.4rem] w-auto" />
    </Reveal>
  );
}

function Cover() {
  return (
    <div className="absolute inset-0 grid grid-cols-[1fr_1.15fr] items-center gap-[5rem] px-[10rem] py-[9rem]">
      <div>
        <Reveal delay={0.1} className="text-[1.8rem] font-bold text-accent">
          {CONFIG.event} · {CONFIG.org}
        </Reveal>
        <div className="mt-[2.4rem] flex items-center gap-[2rem]">
          <Reveal delay={0.3} scale={0.7} y={0}>
            <img src={asset('icon.svg')} alt="" className="h-[7.6rem] w-[7.6rem]" />
          </Reveal>
          <h1 className="text-[8.4rem] leading-none font-extrabold tracking-[-0.04em]">
            <Words text="정도현장" delay={0.35} />
          </h1>
        </div>
        <p className="mt-[3.2rem] text-[5rem] leading-[1.2] font-extrabold tracking-[-0.03em]">
          <Words text="사진을 넣으면," delay={0.7} />
          <br />
          <Words text="*기록이 끝납니다*" delay={0.95} />
        </p>
        <div className="mt-[4rem]">
          <Logos delay={1.3} />
        </div>
      </div>
      <Reveal delay={0.6} y={50} scale={0.96} duration={1}>
        <Shot src="ui/x05_read.jpg" alt="정도현장 판독 화면: 사진 위에 찾은 숫자 위치가 표시되고 엑셀 한 줄에 값이 들어간 모습" />
      </Reveal>
    </div>
  );
}

/** 맡은 일로 묶은 팀. 한 번에 모두 보여 준다 */
const GROUPS = [
  { role: '팀장 · PM', col: 0, people: [{ name: '양희승', what: '유속계 프로그램 · 시료 · 먼지 화면 · 전체 통합', gh: 'didgmltmd', photo: true }] },
  { role: '현장 서버', col: 0, people: [{ name: '황여준', what: '백엔드 서버', gh: 'Agheel' }] },
  {
    role: '실험 PC 도구',
    col: 1,
    people: [
      { name: '남경태', what: '풍동 CSV 판별 · 계산', gh: 'newwwwwb' },
      { name: '한영진', what: '풍동 CSV 계산 · 엑셀 출력', gh: 'aengjins' },
    ],
  },
  {
    role: '사진 판독',
    col: 2,
    people: [
      { name: '안지호', what: '판독 모델 개선 · LCD 평가', gh: 'anyway3' },
      { name: '백정윤', what: '사진 판독 모듈', gh: 'arabene' },
    ],
  },
  {
    role: '선별 · 백엔드',
    col: 3,
    people: [
      { name: '최용탁', what: '엔진 · API · 빌드', gh: 'Destiny-star03', photo: true },
      { name: '박다운', what: '데이터 선별 · 병합 모듈', gh: 'dawoon-1' },
    ],
  },
] as { role: string; col: number; people: { name: string; what: string; gh: string; photo?: boolean }[] }[];

function Team() {
  return (
    <Body className="flex flex-col">
      <Title text="저희는 여덟 명이 함께한 *정도현장 팀입니다*" />
      <div className="mt-[3.2rem] grid flex-1 grid-cols-4 gap-[1.8rem]">
        {[0, 1, 2, 3].map((col) => (
          <div key={col} className="flex flex-col gap-[1.6rem]">
            {GROUPS.map((g, gi) => {
              if (g.col !== col) return null;
              return (
                <motion.div
                  key={g.role}
                  className="flex flex-1 flex-col"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE, delay: 0.3 + gi * 0.1 }}
                >
                  <p className="mb-[0.8rem] text-[1.6rem] font-extrabold text-sub">{g.role}</p>
                  <div className="flex flex-1 flex-col justify-center gap-[1.8rem] rounded-[1.8rem] bg-surface p-[2rem] ring-1 ring-white/5">
                    {g.people.map((m) => (
                      <div key={m.name} className="flex items-center gap-[1.5rem]">
                        {m.photo ? (
                          <img src={asset(`team/${m.gh}.jpg`)} alt={`${m.name} 프로필 사진`} className="h-[6.4rem] w-[6.4rem] shrink-0 rounded-full object-cover ring-2 ring-white/15" draggable={false} />
                        ) : (
                          <span className="flex h-[6.4rem] w-[6.4rem] shrink-0 items-center justify-center rounded-full bg-raised text-[2.4rem] font-extrabold text-ink ring-2 ring-white/10">{m.name.slice(1, 2)}</span>
                        )}
                        <div className="min-w-0">
                          <p className="text-[2.5rem] leading-none font-extrabold">{m.name}</p>
                          <p className="mt-[0.7rem] text-[1.5rem] leading-[1.35] font-semibold text-sub">{m.what}</p>
                          <p data-fine-print className="mt-[0.3rem] text-[1.15rem] font-semibold text-faint">
                            @{m.gh}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </Body>
  );
}

/** 받은 과제: 누가, 무엇을 맡겼나. 과제 두 개가 차례로 놓인다 */
function Brief({ step }: SlideProps) {
  const tasks = [
    { no: '과제 1', name: '시료채취 · 먼지', who: '한인규 연구원님', from: '현장에서 찍은 장비 화면 사진', to: '결과 엑셀', img: 'raw/p3.jpg', accent: '#ff9a3d' },
    { no: '과제 2', name: '유속계', who: '홍남선 연구원님', from: '풍동 시험 결과(CSV) · 장비 사진', to: '성적서 · 시험일지', img: 'real/flowmeter.jpg', accent: '#4cc3ff' },
  ];
  return (
    <Body className="flex flex-col">
      <Kicker>받은 과제</Kicker>
      <Title text="저희는 정도검사 기록을 *자동으로 만드는 과제*를 받았습니다" className="text-[3.8rem]" />
      <div className="mt-[2.6rem] flex items-center gap-[2rem]">
        <Reveal delay={0.5} className="inline-flex shrink-0 items-center rounded-[1rem] bg-white px-[1.6rem] py-[1rem]">
          <img src={asset('logo/ktl.png')} alt="한국산업기술시험원" className="h-[2.4rem] w-auto" />
        </Reveal>
        <Reveal delay={0.65} className="text-[2rem] leading-[1.45] font-semibold text-sub">
          한국산업기술시험원 연구원님들은 <b className="font-extrabold text-ink">측정 장비가 정확한지 검사(정도검사)</b>하고,
          <br />그 결과를 손으로 옮겨 적어 기록과 성적서로 남깁니다. 이 옮겨 적는 일을 맡았습니다.
        </Reveal>
      </div>
      <div className="mt-auto grid grid-cols-2 gap-[2.4rem]">
        {tasks.map((t, i) => (
          <Step key={t.no} on={step >= i + 1} className="flex h-[23rem] overflow-hidden rounded-[2rem] bg-surface ring-1 ring-white/5">
            <img src={asset(t.img)} alt={`${t.name} 현장 사진`} className="h-full w-[17rem] shrink-0 object-cover" draggable={false} />
            <div className="flex flex-1 flex-col p-[2.4rem]">
              <p className="text-[1.6rem] font-extrabold" style={{ color: t.accent }}>
                {t.no} · {t.who}
              </p>
              <p className="mt-[0.6rem] text-[3.6rem] leading-[1.15] font-extrabold tracking-[-0.03em]">{t.name}</p>
              <div className="mt-auto">
                <p className="text-[1.7rem] font-semibold text-sub">{t.from}</p>
                <p className="mt-[0.5rem] flex items-center gap-[1rem] text-[2.4rem] font-extrabold" style={{ color: t.accent }}>
                  <Arrow className="h-[2.4rem] w-[2.4rem]" />
                  {t.to}
                </p>
              </div>
            </div>
          </Step>
        ))}
      </div>
    </Body>
  );
}

const PHOTOS = ['raw/p1.jpg', 'raw/p3.jpg', 'real/a3.jpg', 'real/d2.jpg', 'raw/p2.jpg', 'real/d5.jpg', 'raw/p6.jpg', 'real/a1.jpg'];
const ROW = ['raw/p3.jpg', 'raw/p4.jpg', 'raw/p5.jpg', 'raw/p6.jpg', 'raw/p7.jpg', 'raw/p8.jpg'];
const TYPED = '1.0306';

/**
 * 현장의 문제 한 장.
 * 0 현장 사진 여덟 장 → 1 한 장(Defender)이 왼쪽으로 커지고 결과 엑셀이 열린다 → 2 숫자를 옮겨 친다 → 3 다음 사진, 다음 칸 → 반복
 */
function Problem({ step }: SlideProps) {
  const desk = step >= 1;
  const col = step >= 3 ? 1 : 0;
  const photo = ROW[col];
  return (
    <Body className="flex flex-col">
      <div className="relative h-[6.6rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={desk ? 'desk' : 'field'} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
            {desk ? (
              <Title text="사무실에 돌아오면, *한 장씩 보며 옮겨 적으십니다*" delay={0.05} />
            ) : (
              <Title text="연구원님은 현장에서 *사진으로 기록을 남기십니다*" />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative mt-[3rem] flex-1">
        {/* 현장 사진 여덟 장. 엑셀로 옮겨 적는 장면에서는 Defender 사진 한 장만 왼쪽으로 커진다 */}
        <AnimatePresence>
        {!desk && (
          <div key="field" className="absolute inset-x-0 top-0 grid grid-cols-4 gap-[1.4rem]">
            {PHOTOS.map((p, i) => (
              <motion.div
                key={p}
                layoutId={p === 'raw/p3.jpg' ? 'problem-photo' : undefined}
                className="relative h-[16.6rem] overflow-hidden rounded-[1.2rem] ring-1 ring-white/10"
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.07 }}
              >
                <img src={asset(p)} alt="현장에서 찍은 장비 화면 사진" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
              </motion.div>
            ))}
          </div>
        )}
        </AnimatePresence>
        {desk && (
          <div className="grid h-full grid-cols-[26rem_1fr] items-start gap-[3rem]">
            <div>
              <motion.div layoutId="problem-photo" className="relative h-[23.4rem] overflow-hidden rounded-[1.4rem] ring-2 ring-accent/60" transition={{ duration: 0.8, ease: EASE }}>
                <AnimatePresence initial={false}>
                  <motion.img
                    key={photo}
                    src={asset(photo)}
                    alt="현장 사진: 장비 화면"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    draggable={false}
                  />
                </AnimatePresence>
              </motion.div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={col} className="mt-[1.2rem] text-[1.6rem] font-bold text-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {col === 0 ? '현장 사진 · 측정 1 · Defender 510' : '다음 사진 · 측정 2'}
                </motion.p>
              </AnimatePresence>
            </div>
            <Step on delay={0.35} x={40} y={0} className="overflow-hidden rounded-[1.4rem] bg-white text-night shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)]">
              <div className="flex h-[3.4rem] items-center gap-[0.6rem] bg-[#1d6f42] px-[1.2rem]">
                <span className="h-[0.8rem] w-[0.8rem] rounded-full bg-white/40" />
                <span className="h-[0.8rem] w-[0.8rem] rounded-full bg-white/40" />
                <span className="h-[0.8rem] w-[0.8rem] rounded-full bg-white/40" />
                <span className="ml-[1rem] text-[1.4rem] font-bold text-white">결과 엑셀</span>
              </div>
              <div className="grid grid-cols-[13rem_repeat(6,1fr)] text-[1.4rem]">
                <div className="border-r border-b border-[#d0d7de] bg-[#f3f4f6]" />
                {ROW.map((p, i) => (
                  <div key={p} className={`flex flex-col items-center gap-[0.4rem] border-r border-b border-[#d0d7de] bg-[#f3f4f6] p-[0.6rem] ${i === col ? 'bg-[#e6f4ea]' : ''}`}>
                    <img src={asset(p)} alt="" className="h-[5.6rem] w-full rounded-[0.3rem] object-cover" draggable={false} />
                    <span className="font-bold">측정 {i + 1}</span>
                  </div>
                ))}
                <div className="flex h-[5.4rem] items-center border-r border-b border-[#d0d7de] bg-[#f3f4f6] px-[0.8rem] text-[1.3rem] font-bold">26-037969-01-1</div>
                {ROW.map((p, i) => (
                  <div
                    key={p}
                    className={`relative flex h-[5.4rem] items-center justify-end border-r border-b border-[#d0d7de] px-[0.8rem] text-[2rem] font-bold tabular-nums ${
                      i === col && step >= 2 ? 'outline-[0.25rem] -outline-offset-[0.25rem] outline-[#1d6f42]' : ''
                    }`}
                  >
                    {i === 0 && step >= 2 && <Typed text={TYPED} play={step === 2} />}
                    {i === col && step >= 2 && (i > 0 || step === 2) && <Caret />}
                  </div>
                ))}
              </div>
            </Step>
          </div>
        )}
      </div>
      <Step on={step >= 3} delay={0.5} className="self-start rounded-full bg-x/10 px-[2.4rem] py-[1.2rem] ring-1 ring-x/40">
        <p className="text-[2.4rem] font-extrabold tracking-[-0.02em]">
          사진을 확인하고, <span className="text-x">다시 타이핑합니다</span> <span className="text-sub">× 사진 수 × 세부번호 수</span>
        </p>
      </Step>
    </Body>
  );
}

/** 한 글자씩 찍힌다(play가 꺼지면 다 찍힌 채로 둔다) */
function Typed({ text, play }: { text: string; play: boolean }) {
  return (
    <span>
      {[...text].map((ch, i) => (
        <motion.span key={i} initial={play ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: play ? 0.6 + i * 0.16 : 0, duration: 0.01 }}>
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function Caret() {
  return (
    <motion.span
      className="ml-[0.2rem] inline-block h-[2.4rem] w-[0.2rem] bg-night"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
    />
  );
}

function Road() {
  return (
    <Body className="flex flex-col">
      <Title text="오늘은 *과제 두 개*로 나눠 말씀드리겠습니다" />
      <div className="flex flex-1 items-center justify-center">
        <Roadmap current={-1} size="full" />
      </div>
      <Reveal delay={1.8} className="mb-[2rem] text-[1.8rem] font-bold text-sub">
        과제마다 같은 순서로 ↓
      </Reveal>
    </Body>
  );
}

const PRINCIPLES = [
  {
    t: '이 PC 안에서',
    s: '인터넷 없이 · 사진이 밖으로 나가지 않아요',
    icon: (
      <>
        <rect x="7" y="9" width="34" height="22" rx="3" />
        <path d="M3 38h42M18 31l-2 7M30 31l2 7" />
      </>
    ),
  },
  {
    t: '모르면 멈춤',
    s: '확실하지 않은 값은 넣지 않아요',
    icon: (
      <>
        <path d="M17 4h14l13 13v14L31 44H17L4 31V17z" />
        <path d="M16 24h16" />
      </>
    ),
  },
  {
    t: '일하던 순서대로',
    s: '새로 배워야 하는 프로그램이 되지 않게',
    icon: (
      <>
        <circle cx="10" cy="11" r="4" />
        <circle cx="38" cy="37" r="4" />
        <path d="M14 11h14a6.5 6.5 0 0 1 0 13H20a6.5 6.5 0 0 0 0 13h14" />
      </>
    ),
  },
];

/** 두 과제 공통 원칙. 가운데 카드에서는 확실하지 않은 값이 빈칸으로 바뀌는 모습을 보여 준다 */
function Principles({ step }: SlideProps) {
  return (
    <Body className="flex flex-col">
      <Kicker>두 과제 공통</Kicker>
      <Title text="저희는 만들면서 *세 가지 원칙*을 지켰습니다" />
      <div className="mt-auto grid grid-cols-3 gap-[2rem]">
        {PRINCIPLES.map((p, i) => (
          <Step key={p.t} on={step >= i} className="flex h-[32rem] flex-col rounded-[2rem] bg-surface p-[2.8rem] ring-1 ring-white/5">
            <div className="flex items-center justify-between">
              <svg viewBox="0 0 48 48" className="h-[5rem] w-[5rem] text-accent" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {p.icon}
              </svg>
              <span className="text-[1.6rem] font-extrabold text-faint tabular-nums">0{i + 1}</span>
            </div>
            <p className="mt-[2rem] text-[3.4rem] font-extrabold tracking-[-0.02em]">{p.t}</p>
            <p className="mt-[0.8rem] text-[1.8rem] leading-[1.4] font-semibold text-sub">{p.s}</p>
            <div className="mt-auto">
              {i === 0 && (
                <div className="flex gap-[0.8rem]">
                  <Chip tone="ok">로컬 판독</Chip>
                  <Chip tone="x">인터넷 ✕</Chip>
                </div>
              )}
              {i === 1 && <StopDemo play={step >= 1} />}
              {i === 2 && (
                <div className="flex gap-[0.8rem]">
                  <Chip tone="accent">일하시던 순서</Chip>
                  <Chip tone="accent">쓰시던 양식</Chip>
                </div>
              )}
            </div>
          </Step>
        ))}
      </div>
    </Body>
  );
}

/** 엇갈린 값(1.03?6)이 들어가지 않고 빈칸 · 확인으로 바뀐다 */
function StopDemo({ play }: { play: boolean }) {
  return (
    <div className="flex items-center gap-[1.2rem]">
      <div className="relative flex h-[4.4rem] w-[13rem] items-center justify-end overflow-hidden rounded-[0.6rem] bg-white px-[1rem] text-[2rem] font-bold text-night tabular-nums">
        <AnimatePresence mode="wait" initial={false}>
          {!play ? (
            <motion.span key="guess" exit={{ opacity: 0 }}>
              1.03?6
            </motion.span>
          ) : (
            <motion.span key="blank" className="text-[1.6rem] text-x" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
              빈칸
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <motion.span initial={{ opacity: 0, x: -10 }} animate={play ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }} transition={{ delay: play ? 1.1 : 0, duration: 0.5, ease: EASE }}>
        <Chip tone="x">사람이 확인</Chip>
      </motion.span>
    </div>
  );
}

/** 과제 1 구역의 첫 장(요청 앞): 지금은 사진을 보며 손으로 옮겨 적는다 */
export const PROBLEM: SlideDef = {
  id: 'problem',
  section: 'sample',
  title: '요청',
  stage: 'ask',
  steps: 4,
  notes: '과제 1의 현장부터 보겠습니다. 연구원님은 현장에서 장비마다 형식승인표, 증명서, 그리고 측정 중인 장비 화면을 사진으로 남깁니다. 모두 실제 현장 사진입니다.\n(다음) 사무실로 돌아오면, 이 사진을 한 장씩 열어 보면서 숫자를 결과 엑셀과 Claydox에 옮겨 적습니다.\n(다음) 이 Defender 화면의 평균 유량 1.0306을 확인하고 엑셀 칸에 다시 타이핑하고,\n(다음) 다음 사진을 열어 또 확인하고 타이핑하는 식입니다. 사진 수만큼, 세부번호 수만큼 되풀이됩니다.',
  images: [...PHOTOS, ...ROW].map(asset),
  Component: Problem,
};

export const INTRO: SlideDef[] = [
  {
    id: 'cover',
    section: 'intro',
    steps: 1,
    notes: '안녕하세요. 정도현장 팀입니다. 한국산업기술시험원 연구원님들께서 요청해 주신 정도검사 기록 프로그램, 정도현장을 보고드리겠습니다. 한 줄로 말씀드리면, 현장 사진을 넣으면 기록이 끝나는 프로그램입니다.',
    images: [asset('ui/x05_read.jpg'), asset('icon.svg'), asset('logo/ktl.png'), asset('logo/yonam.png')],
    Component: Cover,
  },
  {
    id: 'team',
    section: 'intro',
    steps: 1,
    notes: '저희 정도현장 팀은 여덟 명입니다. 팀장이자 PM인 양희승이 유속계 프로그램과 시료 · 먼지 화면, 전체 통합을 맡았고, 황여준은 현장 서버, 남경태와 한영진은 풍동 CSV를 계산하는 실험 PC 도구, 안지호와 백정윤은 사진 판독 — 12월 11일 미팅 뒤로는 안지호가 판독 모델 개선을 맡았습니다. 최용탁과 박다운은 데이터 선별과 병합 — 미팅 뒤로는 최용탁이 엔진 · API · 빌드 같은 백엔드를 맡았습니다.',
    images: [asset('team/didgmltmd.jpg'), asset('team/Destiny-star03.jpg')],
    Component: Team,
  },
  {
    id: 'brief',
    section: 'intro',
    steps: 3,
    notes: '먼저 저희가 받은 과제입니다. 한국산업기술시험원 연구원님들은 현장의 측정 장비가 정확한지 검사하는 정도검사를 하고, 그 결과를 손으로 옮겨 적어 기록과 성적서로 남깁니다. 저희는 이 옮겨 적는 일을 자동으로 만드는 과제를 받았습니다.\n(다음) 과제는 두 개입니다. 과제 1은 한인규 연구원님의 시료채취 · 먼지 — 현장에서 찍은 장비 화면 사진 속 숫자를 결과 엑셀로 옮기는 일입니다.\n(다음) 과제 2는 홍남선 연구원님의 유속계 — 풍동 시험 결과와 장비 사진으로 성적서와 시험일지를 만드는 일입니다.',
    images: [asset('raw/p3.jpg'), asset('real/flowmeter.jpg')],
    Component: Brief,
  },
  {
    id: 'road',
    section: 'intro',
    rail: 'all',
    steps: 1,
    notes: '오늘은 이 순서로 말씀드리겠습니다. 과제 1 시료채취 · 먼지, 그 안의 사진 판독을 어떻게 정확하게 만들었는지 따로 보여 드리고, 과제 2 유속계입니다. 과제마다 연구원님의 요청, 저희가 처음 만든 것, 미팅에서 들은 요구사항의 반영, 최종본과 시연 순서이고, 마지막에 현장에서 달라지는 것을 정리하겠습니다.',
    Component: Road,
  },
  {
    id: 'principles',
    section: 'intro',
    steps: 3,
    notes: '만들면서 세 가지를 지켰습니다. 첫째, 모든 처리는 이 PC 안에서 인터넷 없이 합니다.\n(다음) 둘째, 확실하지 않으면 값을 넣지 않고 멈춥니다. 틀린 값이 들어가는 것보다 빈칸이 낫기 때문입니다.\n(다음) 셋째, 연구원님이 일하시던 순서와 쓰시던 양식에 그대로 들어가게 만들었습니다. 이 프로그램이 새로 배워야 하는 일이 되지 않도록 했습니다.',
    Component: Principles,
  },
];
