// 여는 말: 표지 → 팀 → 오늘의 길(로드맵 · 과제 사진) → 두 과제 공통 원칙
// 현장의 문제(사진을 보며 옮겨 적기)는 과제 1 이야기라 과제 1 구역의 '요청' 맨 앞에 놓는다(PROBLEM → sample.tsx)

import { AnimatePresence, motion } from 'motion/react';
import { asset, CONFIG } from '../config';
import { Roadmap } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { Chip, EASE, Reveal, Words } from '../ui/motion';
import { Body, Kicker, Shot, Step, Title } from './kit';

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
          <Words text="하시던 일은 그대로," delay={0.7} />
          <br />
          <Words text="*기록만 자동으로*" delay={0.95} />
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

/** 팀 여덟 명. 사진 없이 이름과 맡은 일만, 같은 크기 여덟 칸으로 */
const TEAM = [
  { role: '팀장 · PM', name: '양희승', what: ['유속계 · 시료 · 먼지 화면', '전체 통합'] },
  { role: '현장 서버', name: '황여준', what: ['백엔드 서버'] },
  { role: '실험 PC 도구', name: '남경태', what: ['풍동 CSV 판별', '계산'] },
  { role: '실험 PC 도구', name: '한영진', what: ['풍동 CSV 계산', '엑셀 출력'] },
  { role: '사진 판독', name: '안지호', what: ['판독 모델 개선', 'LCD 평가'] },
  { role: '사진 판독', name: '백정윤', what: ['사진 판독 모듈'] },
  { role: '백엔드', name: '최용탁', what: ['엔진 · API', '빌드'] },
  { role: '데이터 선별', name: '박다운', what: ['데이터 선별', '병합 모듈'] },
];

function Team() {
  return (
    <Body className="flex flex-col">
      <Title text="저희는 여덟 명이 *업무를 나눠서 진행했습니다*" />
      <div className="mt-[3.2rem] grid flex-1 grid-cols-4 grid-rows-2 gap-[1.8rem]">
        {TEAM.map((m, i) => (
          <Step key={m.name} on delay={0.3 + i * 0.06} className="flex flex-col rounded-[1.8rem] bg-surface p-[2.2rem] ring-1 ring-white/5">
            <p className="text-[1.7rem] font-extrabold text-accent">{m.role}</p>
            <p className="mt-[0.5rem] text-[3.4rem] leading-[1.15] font-extrabold tracking-[-0.02em]">{m.name}</p>
            <div className="mt-auto text-[1.8rem] leading-[1.4] font-bold whitespace-nowrap text-ink/85">
              {m.what.map((w) => (
                <p key={w}>{w}</p>
              ))}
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
              <Title text="그 숫자를 사무실에서 *하나하나 다시 치고 계셨습니다*" delay={0.05} />
            ) : (
              <Title text="현장에서는 *사진이 곧 기록*입니다" />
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

/** 입력 커서. 몇 번만 깜빡이고 멈춘다(계속 움직이는 것은 눈에 거슬린다) */
function Caret() {
  return (
    <motion.span
      className="ml-[0.2rem] inline-block h-[2.4rem] w-[0.2rem] bg-night"
      animate={{ opacity: [1, 1, 0, 0, 1] }}
      transition={{ duration: 1, repeat: 2, times: [0, 0.5, 0.5, 0.99, 1] }}
    />
  );
}

/** 로드맵 점 위에 뜨는 사진: 과제 1 장비 화면 → 판독이 숫자를 찾은 LCD → 과제 2 유속계 */
const ROAD_PHOTOS = [
  { src: 'raw/p3.jpg', alt: '시료채취 장비 화면 사진: Defender 510', pos: '50% 85%', accent: '#ff9a3d' },
  { src: 'ocr/o3_lcdbox.jpg', alt: '펴진 LCD 화면에서 숫자 칸을 찾은 모습', pos: '50% 50%', accent: '#3dd68c' },
  { src: 'real/flowmeter.jpg', alt: '유속계 VOT-03D 실물 사진', pos: '50% 45%', accent: '#4cc3ff' },
];

function Road() {
  return (
    <Body tight className="flex flex-col">
      <Title text="오늘은 *과제 두 개*로 나눠 말씀드리겠습니다" />
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="flex w-[84rem] justify-between">
          {ROAD_PHOTOS.map((p, i) => (
            <div key={p.src} className="flex w-[4.6rem] flex-col items-center">
              <Step on delay={0.35 + i * 0.38} y={20} className="h-[15rem] w-[20.5rem] shrink-0 overflow-hidden rounded-[1.6rem] bg-surface">
                <img src={asset(p.src)} alt={p.alt} className="h-full w-full object-cover" style={{ objectPosition: p.pos }} draggable={false} />
              </Step>
              <motion.span className="my-[0.7rem] h-[2rem] w-[0.3rem] origin-bottom rounded-full" style={{ background: p.accent }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.4, ease: EASE, delay: 0.3 + i * 0.38 }} />
            </div>
          ))}
        </div>
        <Roadmap current={-1} size="full" />
      </div>
      <Reveal delay={1.8} className="mb-[1rem] text-[1.8rem] font-bold text-sub">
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
    s: '느린 것보다 치명적인 건, 틀린 값입니다',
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
  notes: '과제 1의 현장부터 보겠습니다. 현장에서는 사진이 곧 기록입니다. 연구원님은 장비마다 형식승인표, 증명서, 그리고 측정 중인 장비 화면을 사진으로 남깁니다. 모두 실제 현장 사진입니다.\n(다음) 사무실로 돌아오면, 이 사진을 한 장씩 열어 보면서 숫자를 결과 엑셀과 Claydox에 옮겨 적습니다.\n(다음) 이 Defender 화면의 평균 유량 1.0306을 확인하고 엑셀 칸에 다시 타이핑하고,\n(다음) 다음 사진을 열어 또 확인하고 타이핑하는 식입니다. 사진 수만큼, 세부번호 수만큼 되풀이됩니다.',
  images: [...PHOTOS, ...ROW].map(asset),
  Component: Problem,
};

export const INTRO: SlideDef[] = [
  {
    id: 'cover',
    section: 'intro',
    steps: 1,
    notes: '안녕하세요. 정도현장 팀입니다. 한국산업기술시험원 연구원님들께서 요청해 주신 정도검사 기록 프로그램, 정도현장을 보고드리겠습니다. 한 줄로 말씀드리면, 하시던 일은 그대로 두고 기록만 자동으로 만들어 드리는 프로그램입니다.',
    images: [asset('ui/x05_read.jpg'), asset('icon.svg'), asset('logo/ktl.png'), asset('logo/yonam.png')],
    Component: Cover,
  },
  {
    id: 'team',
    section: 'intro',
    steps: 1,
    notes: '저희 정도현장 팀은 여덟 명이 업무를 나눠서 진행했습니다. 팀장이자 PM인 양희승이 유속계 프로그램과 시료 · 먼지 화면, 전체 통합을 맡았고, 황여준은 현장 서버, 남경태와 한영진은 풍동 CSV를 계산하는 실험 PC 도구를 맡았습니다. 안지호와 백정윤은 사진 판독, 최용탁은 엔진 · API · 빌드 같은 백엔드, 박다운은 데이터 선별과 병합을 맡았습니다.',
    Component: Team,
  },
  {
    id: 'road',
    section: 'intro',
    rail: 'all',
    steps: 1,
    images: ROAD_PHOTOS.map((p) => asset(p.src)),
    notes: '저희가 맡은 일은, 한국산업기술시험원 연구원님들이 측정 장비가 정확한지 검사하고 그 결과를 손으로 옮겨 적으시던 일을 자동으로 만드는 것입니다. 과제는 두 개입니다. 과제 1은 한인규 연구원님의 시료채취 · 먼지로 현장 사진 속 숫자를 결과 엑셀로 옮기는 일, 과제 2는 홍남선 연구원님의 유속계로 풍동 시험 결과와 장비 사진으로 성적서와 시험일지를 만드는 일입니다. 순서는 과제 1, 그 안의 사진 판독을 어떻게 정확하게 만들었는지 따로 보여 드리고, 과제 2 유속계입니다. 과제마다 연구원님의 요청, 저희가 처음 만든 것, 미팅에서 들은 요구사항의 반영, 최종본과 시연 순서이고, 마지막에 현장에서 달라지는 것을 정리하겠습니다.',
    Component: Road,
  },
  {
    id: 'principles',
    section: 'intro',
    steps: 3,
    notes: '만들면서 세 가지를 지켰습니다. 첫째, 모든 처리는 이 PC 안에서 인터넷 없이 합니다.\n(다음) 둘째, 확실하지 않으면 값을 넣지 않고 멈춥니다. 느린 것보다 치명적인 건 틀린 값이기 때문입니다.\n(다음) 셋째, 연구원님이 일하시던 순서와 쓰시던 양식에 그대로 들어가게 만들었습니다. 이 프로그램이 새로 배워야 하는 일이 되지 않도록 했습니다.',
    Component: Principles,
  },
];
