// 과제 1 · 시료채취 · 먼지(한인규 연구원님)
// 요청 → 처음 만든 것(11월 첫 판 · 12월 초 0.1.8) → 미팅에서 예상이 깨짐 → 만드는 쪽과 쓰는 쪽의 차이
// → 들은 말대로 하나씩 고침 → 연구원님이 말씀하신 순서 그대로(조작 화면) → 최종본 → 시연
// 인용은 2026-12-11 미팅 녹음 받아쓰기에서 옮겼다(소리 나는 대로 적힌 낱말만 바로잡음).

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { asset } from '../config';
import { Opener } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { Bubble, Chip, EASE, Reveal } from '../ui/motion';
import { Arrow, Body, DemoStage, Heard, Kicker, mk, Operate, Shatter, Step, Still, Title, type Mark, type OpScreen } from './kit';
import { PROBLEM } from './intro';
import { Lessons, type LessonItem } from './lesson';

function Open() {
  return <Opener section="sample" title="시료채취 · 먼지" sub="한인규 연구원님" />;
}

/** 요청 세 가지를 실제 사진 · 표로 보여 준다 */
function Ask({ step }: SlideProps) {
  return (
    <Body className="flex flex-col">
      <Title text="사진 속 숫자는 *OCR로*, 계산은 *엑셀로*" />
      <div className="mt-auto grid grid-cols-3 gap-[2rem]">
        <Step on={step >= 0} delay={0.3} className="flex h-[31rem] flex-col overflow-hidden rounded-[2rem] bg-surface ring-1 ring-white/5">
          <div className="relative h-[17.4rem]">
            <img src={asset('raw/p3.jpg')} alt="장비 화면 사진: Defender 510" className="absolute inset-0 h-full w-full object-cover object-[center_85%]" draggable={false} />
            <motion.span
              data-overlay
              className="absolute rounded-[0.5rem] ring-[0.3rem] ring-accent"
              style={{ left: '20%', top: '43%', width: '39%', height: '36%', background: 'color-mix(in oklab, var(--accent) 14%, transparent)' }}
              initial={{ opacity: 0, scale: 1.3 }}
              animate={step >= 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.3 }}
              transition={{ duration: 0.5, ease: EASE, delay: 1 }}
            />
          </div>
          <div className="flex flex-1 flex-col p-[2.2rem]">
            <p className="text-[1.5rem] font-extrabold text-accent">요청 1</p>
            <p className="mt-[0.3rem] text-[2.6rem] font-extrabold tracking-[-0.02em]">사진 속 결과값</p>
            <div className="mt-auto flex items-center gap-[1.2rem]">
              <Arrow className="h-[2.4rem] w-[2.4rem] text-accent" />
              <span className="text-[1.7rem] font-bold text-sub">OCR로 읽어서</span>
              <motion.span
                className="rounded-[0.6rem] bg-white px-[1.2rem] py-[0.3rem] text-[2.4rem] font-extrabold text-night tabular-nums"
                initial={{ opacity: 0, x: -14 }}
                animate={step >= 0 ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.5, ease: EASE, delay: 1.5 }}
              >
                1.0306
              </motion.span>
            </div>
          </div>
        </Step>
        <Step on={step >= 1} className="flex h-[31rem] flex-col overflow-hidden rounded-[2rem] bg-surface ring-1 ring-white/5">
          <div className="grid h-[17.4rem] grid-cols-2 gap-[0.3rem]">
            <img src={asset('raw/p1.jpg')} alt="형식승인표 사진" className="h-full w-full object-cover" draggable={false} />
            <img src={asset('raw/p2.jpg')} alt="정도검사 증명서 사진" className="h-full w-full object-cover" draggable={false} />
          </div>
          <div className="flex flex-1 flex-col p-[2.2rem]">
            <p className="text-[1.5rem] font-extrabold text-accent">요청 2</p>
            <p className="mt-[0.3rem] text-[2.6rem] font-extrabold tracking-[-0.02em]">형식승인표 · 증명서</p>
            <div className="mt-auto flex items-center gap-[0.7rem]">
              <Arrow className="h-[2.4rem] w-[2.4rem] text-accent" />
              {['승인번호', '제조사', '제조번호'].map((c, i) => (
                <motion.span key={c} initial={{ opacity: 0, y: 10 }} animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: 0.4, ease: EASE, delay: step >= 1 ? 0.6 + i * 0.15 : 0 }}>
                  <Chip tone="accent" className="whitespace-nowrap">
                    {c}
                  </Chip>
                </motion.span>
              ))}
            </div>
          </div>
        </Step>
        <Step on={step >= 2} className="flex h-[31rem] flex-col overflow-hidden rounded-[2rem] bg-surface ring-1 ring-white/5">
          <div className="h-[17.4rem] bg-white p-[1.4rem] text-night">
            <div className="grid grid-cols-[1fr_1fr_1fr_1.1fr_0.8fr] overflow-hidden rounded-[0.5rem] border border-[#c9d1d9] text-center text-[1.35rem] font-bold">
              {['측정 1', '측정 2', '측정 3', '허용 오차', '적부'].map((h, i) => (
                <div key={h} className={`border-b border-[#c9d1d9] py-[0.6rem] text-white ${i < 4 ? 'border-r' : ''} ${i >= 3 ? 'bg-[#14532d]' : 'bg-[#1d6f42]'}`}>
                  {h}
                </div>
              ))}
              {['1.0306', '1.0285', '1.0302'].map((v) => (
                <div key={v} className="border-r border-[#c9d1d9] py-[1.1rem] text-[1.7rem] tabular-nums">
                  {v}
                </div>
              ))}
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  className={`bg-[#e6f4ea] py-[1.1rem] text-[1.5rem] font-extrabold text-[#14532d] italic ${i === 0 ? 'border-r border-[#c9d1d9]' : ''}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: step >= 2 ? 1 : 0 }}
                  transition={{ delay: step >= 2 ? 0.8 + i * 0.25 : 0 }}
                >
                  = 수식
                </motion.div>
              ))}
            </div>
            <p className="mt-[1.2rem] text-[1.4rem] font-bold text-[#475569]">엑셀에서 값을 고치면 판정도 따라 바뀌게</p>
          </div>
          <div className="flex flex-1 flex-col p-[2.2rem]">
            <p className="text-[1.5rem] font-extrabold text-accent">요청 3</p>
            <p className="mt-[0.3rem] text-[2.6rem] font-extrabold tracking-[-0.02em]">결과 파일 출력</p>
            <div className="mt-auto flex items-center gap-[0.7rem]">
              <Arrow className="h-[2.4rem] w-[2.4rem] text-accent" />
              <Chip tone="accent">CSV</Chip>
              <Chip tone="accent" className="whitespace-nowrap">
                엑셀 · 수식까지
              </Chip>
            </div>
          </div>
        </Step>
      </div>
    </Body>
  );
}

const OLD_STEPS = ['접수번호', '기록부', '장비 사진', '확인'];

/** 0.1.8의 흐름: 장비 한 대마다 네 단계를 돌고, [+ 다음 장비]로 처음부터 다시. 저절로 돌아간다 */
function Loop() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setT((v) => v + 1), 650);
    return () => window.clearInterval(id);
  }, []);
  const phase = t % (OLD_STEPS.length + 1); // 마지막 한 칸은 '다음 장비'
  const device = (Math.floor(t / (OLD_STEPS.length + 1)) % 9) + 1;
  return (
    <div className="flex items-center gap-[1.6rem] rounded-[1.6rem] bg-surface px-[2rem] py-[1.3rem] ring-1 ring-white/5">
      <p className="shrink-0 text-[2rem] font-extrabold whitespace-nowrap tabular-nums">
        장비 <span className="text-accent">{device}</span> <span className="text-faint">/ 9</span>
      </p>
      <div className="flex items-center gap-[0.4rem]">
        {OLD_STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-[0.4rem]">
            <div className="relative rounded-full px-[1.2rem] py-[0.6rem]">
              {phase === i && <motion.span layoutId="old-loop" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className={`relative text-[1.6rem] font-extrabold whitespace-nowrap ${phase === i ? 'text-night' : phase > i ? 'text-ink' : 'text-faint'}`}>
                {i + 1} {s}
              </span>
            </div>
            {i < OLD_STEPS.length - 1 && <span className="text-[1.4rem] text-faint">›</span>}
          </div>
        ))}
      </div>
      <div className={`flex items-center rounded-full px-[1.3rem] py-[0.6rem] ring-1 transition-colors duration-300 ${phase === OLD_STEPS.length ? 'bg-x/15 ring-x/60' : 'ring-white/10'}`}>
        <span className="text-[1.6rem] font-extrabold whitespace-nowrap">↻ + 다음 장비</span>
      </div>
    </div>
  );
}

export function Frame({ src, alt, cap, className = '', delay = 0 }: { src: string; alt: string; cap: string; className?: string; delay?: number }) {
  return (
    <motion.figure className={className} initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease: EASE, delay }}>
      <div className="overflow-hidden rounded-[1rem] bg-white shadow-[0_2rem_4rem_-1rem_rgb(0_0_0/0.7)] ring-1 ring-white/10">
        <img src={asset(src)} alt={alt} className="block h-auto w-full" draggable={false} />
      </div>
      <figcaption className="mt-[0.7rem] text-[1.5rem] font-bold text-sub">{cap}</figcaption>
    </motion.figure>
  );
}

/** 처음 만든 판(11월): 현장 휴대폰으로 찍고 사무실에서 대조하는 두 화면 */
function First() {
  return (
    <Body tight className="flex flex-col">
      <div className="flex items-end justify-between gap-[3rem]">
        <Title text="처음엔, *이렇게 만들었습니다*" className="text-[3.8rem]" />
        <Reveal delay={0.7} className="mb-[0.5rem] shrink-0 rounded-full bg-surface px-[1.8rem] py-[0.8rem] ring-1 ring-white/5">
          <span className="text-[1.6rem] font-extrabold">11월 · 첫 판</span>
          <span className="ml-[1rem] text-[1.5rem] font-bold text-sub">휴대폰으로 찍고, 사무실에서 대조</span>
        </Reveal>
      </div>
      <div className="mt-[2rem] flex flex-1 items-start justify-center gap-[2.4rem]">
        <Frame src="old/v1_phone.jpg" alt="11월 첫 판: 휴대폰 현장 촬영 화면" cap="휴대폰 · 현장 촬영" className="w-[16.6rem] shrink-0" delay={0.25} />
        <Frame src="old/v1_office.jpg" alt="11월 첫 판: 사무실 대조 화면" cap="사무실 · 사진과 값 대조" className="w-[57rem] shrink-0" delay={0.4} />
      </div>
    </Body>
  );
}

/** 12월 4일 미팅에서 연구원님이 말로 짚어 주신 순서(받아쓰기 원문 그대로) */
const ROUTE = [
  { t: '노트북에서 프로그램을 켜고', q: '노트북을 켜가지고 이 프로그램을 딱 켜', vis: 'laptop' },
  { t: '접수번호를 치고', q: '처음에 이 접수번호를 치고', vis: 'type' },
  { t: '장비 사진을 넣으면, 값이 칸에', q: '이 장비에 대한 사진을 첨부해 쭈루룩 박혀', vis: 'photo' },
  { t: '다음 장비로, 반복', q: '오케이 넥스트 넘어가 … 이렇게 반복해', vis: 'loop' },
  { t: '최종 출력 — 엑셀에 1대 1줄', q: '엑셀 한 파일에 10개 데이터가 10줄이 나오면서', vis: 'excel' },
] as const;

function RouteVis({ kind }: { kind: (typeof ROUTE)[number]['vis'] }) {
  if (kind === 'laptop')
    return (
      <svg viewBox="0 0 48 48" className="h-[3.4rem] w-[3.4rem] text-accent" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="10" width="30" height="20" rx="2.5" />
        <path d="M4 36h40l-3-6H7z" />
      </svg>
    );
  if (kind === 'type') return <span className="rounded-[0.5rem] bg-white px-[0.8rem] py-[0.35rem] font-mono text-[1.25rem] font-bold text-night">26-037969-01-1</span>;
  if (kind === 'photo') return <img src={asset('raw/p3.jpg')} alt="" className="h-full w-full object-cover" draggable={false} />;
  if (kind === 'loop') return <span className="text-[1.7rem] font-extrabold text-accent">↻ 2번 장비</span>;
  return (
    <div className="grid w-[10.4rem] grid-cols-3 overflow-hidden rounded-[0.4rem] bg-white text-center text-[1.2rem] font-bold text-night">
      {['1번', '1.0306', '적합', '2번', '1.0285', '적합'].map((c, i) => (
        <span key={i} className={`border-[#c9d1d9] py-[0.2rem] ${i % 3 < 2 ? 'border-r' : ''} ${i < 3 ? 'border-b bg-[#e6f4ea]' : ''}`}>
          {c}
        </span>
      ))}
    </div>
  );
}

/** 12월 4일: 처음 판을 보신 답("너무 넓다") → 연구원님이 짚어 주신 순서로 방향성을 고쳤다 */
function Pivot({ step }: SlideProps) {
  const fixed = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <div className="relative h-[8.6rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={fixed ? 'after' : 'before'} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
            {fixed ? (
              <>
                <Kicker>12월 4일 · 연구원님이 직접 짚어 주신 순서</Kicker>
                <Title text="그래서, *방향성을 수정했습니다*" delay={0.3} className="text-[3.8rem]" />
              </>
            ) : (
              <>
                <Kicker>12월 4일 · 한국산업기술시험원 미팅</Kicker>
                <Title text="처음 판을 보신 답은, *너무 넓다*" className="text-[3.8rem]" />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-[2rem] grid min-h-0 flex-1 grid-cols-[36rem_1fr] items-center gap-[3rem]">
        <Heard when="12월 4일 미팅" delay={0.3}>
          그 나머지는 없어도 돼. 이거만 있으면 돼요. … <span className="text-accent">너무 넓게 하지 마세요.</span>
        </Heard>
        <div className="relative h-full">
          <AnimatePresence initial={false}>
            {fixed ? (
              <motion.div key="route" className="absolute inset-0 flex flex-col justify-center gap-[0.9rem]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {ROUTE.map((r, i) => (
                  <motion.div
                    key={r.t}
                    className="grid grid-cols-[3rem_12.4rem_1fr] items-center gap-[1.6rem] rounded-[1.4rem] bg-surface px-[1.6rem] py-[0.8rem] ring-1 ring-white/5"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, ease: EASE, delay: 0.3 + i * 0.13 }}
                  >
                    <span className="flex h-[3rem] w-[3rem] items-center justify-center rounded-full bg-accent text-[1.5rem] font-extrabold text-night">{i + 1}</span>
                    <div className="flex h-[4.6rem] items-center justify-center overflow-hidden rounded-[0.8rem] bg-night/60 ring-1 ring-white/10">
                      <RouteVis kind={r.vis} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[2rem] leading-[1.25] font-extrabold tracking-[-0.02em]">{r.t}</p>
                      <p className="mt-[0.2rem] text-[1.45rem] font-semibold text-sub">“{r.q}”</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="wait"
                className="absolute inset-0 flex items-center justify-center rounded-[1.8rem] border-[0.2rem] border-dashed border-line"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ delay: 0.9 }}
              >
                <p className="text-[2rem] font-extrabold text-faint">그래서?</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Body>
  );
}

const V018 = [
  { src: 'ui/o03_first.jpg', alt: '0.1.8: 1번 장비의 접수번호 단계', cap: '0.1.8 · 접수번호 단계', impact: [0.86, 0.45] as [number, number] },
  { src: 'ui/o05b.jpg', alt: '0.1.8: 장비 사진 단계와 다음 장비 단추', cap: '0.1.8 · 장비 사진 단계', impact: [0.14, 0.45] as [number, number] },
];

/** 12월 11일: 방향을 고쳐 만든 0.1.8을 들고 갔다 → 두 화면이 유리처럼 깨지고, 그 자리에 미팅에서 오간 말이 남는다 */
function Break({ step }: SlideProps) {
  const broken = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <div className="relative h-[8.6rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={broken ? 'after' : 'before'} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
            {broken ? (
              <>
                <Kicker>12월 11일 · 미팅을 하고 보니</Kicker>
                <Title text="우리가 예상한 것이, *아니었습니다*" delay={0.5} className="text-[3.8rem]" />
              </>
            ) : (
              <>
                <Kicker>12월 11일 · 한국산업기술시험원 미팅</Kicker>
                <Title text="0.1.8을 들고, *미팅에 갔습니다*" className="text-[3.8rem]" />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative mt-[2rem] flex-1">
        <div className="grid grid-cols-2 gap-[2.4rem]">
          {V018.map((f, i) => (
            <div key={f.src}>
              <Step on delay={0.3 + i * 0.15}>
                <Shatter src={f.src} alt={f.alt} broken={broken} impact={f.impact} />
              </Step>
              <motion.p className="mt-[0.8rem] text-[1.5rem] font-bold text-sub" initial={{ opacity: 0 }} animate={{ opacity: broken ? 0 : 1 }} transition={{ duration: 0.4, delay: broken ? 0 : 0.6 }}>
                {f.cap}
              </motion.p>
            </div>
          ))}
        </div>
        <motion.div className="mt-[1.4rem] flex" initial={{ opacity: 0, y: 20 }} animate={broken ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: broken ? 0 : 0.8 }}>
          <Loop />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-[2.2rem] px-[17rem]">
          <Bubble me name="우리 팀" text="제가 생각한 건 그냥 완전 자동화였어요." show={broken} delay={1.6} />
          <Bubble name="연구원님" text="이건 제가 하는 게 맞아. 수작업을 하는 게 맞아요." show={broken} delay={2.3} />
        </div>
      </div>
    </Body>
  );
}

const GAP = [
  { ours: '완전 자동화', theirs: '사람이 확인할 자리는 남기기', said: '“나머지는 사람이 해도 돼”' },
  { ours: '기능을 많이', theirs: '필요한 것만, 단순하게', said: '“됐어, 거기까지만.”' },
  { ours: '단계마다 화면 이동', theirs: '한 화면에서 끝', said: '“화면 페이지 왔다 갔다 할 필요가 없잖아요”' },
];

/** 만드는 쪽과 쓰는 쪽의 차이. 마지막에 두 판이 가까워지며 '이 차이를 줄이는 것'이 과제가 된다 */
function Gap({ step }: SlideProps) {
  const closed = step >= 2;
  return (
    <Body tight className="flex flex-col">
      <Title text="만드는 쪽과 쓰는 쪽, *생각이 달랐습니다*" className="text-[4.2rem]" />
      <div className="mt-[2.6rem] flex items-stretch justify-center">
        <motion.div layout className="w-[40rem] rounded-[2rem] bg-surface p-[2.4rem] ring-1 ring-white/5" transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}>
          <motion.p layout className="text-[1.6rem] font-extrabold text-sub">
            개발할 때 우리가 생각한 것
          </motion.p>
          <div className="mt-[1.4rem] flex flex-col gap-[1.2rem]">
            {GAP.map((g, i) => (
              <Step key={g.ours} on delay={0.35 + i * 0.15} className="flex h-[7.4rem] items-center rounded-[1.2rem] bg-raised px-[1.8rem] py-[1.2rem]">
                <p className="text-[2.3rem] font-extrabold tracking-[-0.02em]">{g.ours}</p>
              </Step>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="flex shrink-0 flex-col items-center justify-center overflow-hidden"
          initial={false}
          animate={{ width: closed ? '2rem' : '14rem' }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div className="flex flex-col items-center gap-[0.8rem]" initial={false} animate={{ opacity: step >= 1 && !closed ? 1 : 0 }} transition={{ duration: 0.4, delay: step === 1 ? 0.9 : 0 }}>
            <span className="text-[1.5rem] font-extrabold whitespace-nowrap text-x">입장 차이</span>
            <span className="h-[0.3rem] w-[9rem] rounded-full bg-x/60" />
            <span className="text-[1.5rem] font-extrabold whitespace-nowrap text-x">이해도 차이</span>
          </motion.div>
        </motion.div>
        <motion.div layout className="w-[46rem] rounded-[2rem] bg-accent/10 p-[2.4rem] ring-1 ring-accent/40" transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}>
          <motion.p layout className="text-[1.6rem] font-extrabold text-accent">
            실제로 쓰는 연구원님이 원한 것
          </motion.p>
          <div className="mt-[1.4rem] flex flex-col gap-[1.2rem]">
            {GAP.map((g, i) => (
              <Step key={g.theirs} on={step >= 1} x={30} y={0} delay={0.2 + i * 0.18} className="h-[7.4rem] rounded-[1.2rem] bg-night/50 px-[1.8rem] py-[1.2rem]">
                <p className="text-[2.3rem] font-extrabold tracking-[-0.02em]">{g.theirs}</p>
                <p className="mt-[0.2rem] text-[1.45rem] font-semibold text-accent">{g.said}</p>
              </Step>
            ))}
          </div>
        </motion.div>
      </div>
      <Step on={closed} delay={0.7} className="mt-auto self-center rounded-full bg-accent px-[3rem] py-[1.2rem] text-night">
        <p className="text-[2.6rem] font-extrabold tracking-[-0.02em]">그 뒤로 저희의 과제는, 이 차이를 줄이는 것이었습니다</p>
      </Step>
    </Body>
  );
}

const pct = (n: number, x: number, y: number, w: number, h: number): Mark => ({ n, x, y, w, h });

const LESSONS: LessonItem[] = [
  {
    tab: '수량',
    quote: (
      <>
        접수번호 입력하는 칸 옆에 <span className="text-accent">세부 접수 수량</span> 칸을 만들어 주고 … 9개를 넣으면 1번부터 9번까지 쭉.
      </>
    ),
    was: '장비를 한 대씩 추가',
    wasNote: '장비 수만큼 [+ 다음 장비]',
    wasImg: { src: 'ui/o05b.jpg', alt: '0.1.8: 다음 장비 단추', marks: [pct(1, 76.5, 91.5, 23, 7.5)] },
    now: '접수번호 + 수량으로 한 번에',
    nowNote: '세부번호 -1 ~ -9가 바로 만들어져요',
    nowImg: { src: 'ui/x02_new.jpg', alt: '최종본: 새 시험 창의 접수번호와 수량', marks: [mk(1, 920, 362, 232, 232, 36)] },
  },
  {
    tab: '사진 넣기',
    quote: (
      <>
        사진 파일들을 <span className="text-accent">제가 찾아서 넣을게요.</span> … 잘못된 게 나가는 게 맞아.
      </>
    ),
    was: '사진만 올리면, 기기와 자동 짝짓기',
    wasNote: '형식승인표 · 증명서 · 촬영 정보를 읽어 -01 · -02에 붙이려 했어요',
    wasMedia: <ReadClues />,
    now: '세부번호마다 사진 폴더, 사람이 1:1로',
    nowNote: '자동 짝짓기는 하지 않아요',
    nowImg: { src: 'ui/x04_room.jpg', alt: '최종본: 고른 세부번호에 사진 폴더 넣기', marks: [mk(1, 920, 277, 133, 598, 275)] },
  },
  {
    tab: '한 화면',
    quote: (
      <>
        세부 접수 이쪽에 하나 딱 클릭하면 여기에 기록부 사진 나와 있고 … <span className="text-accent">저기서만 다 움직일 수만 있으면</span>
      </>
    ),
    was: '장비 한 대씩, 차례로',
    wasNote: '한 대를 끝까지 넘겨야 다음 장비로 갔어요',
    wasImg: { src: 'ui/o03_first.jpg', alt: '0.1.8: 1번 장비와 네 단계', marks: [pct(1, 22.3, 6.4, 66, 5.6)] },
    now: '세부번호를 눌러, 바로 그 장비로',
    nowNote: '한 화면에서 다른 장비 사진으로 옮겨 가요',
    nowMedia: <Still src="ui/s9_units.jpg" alt="최종본: 세부번호 9개 목록과 고른 장비의 사진 8장" ratio={571 / 750} marks={[{ n: 1, x: 1.5, y: 19, w: 36.5, h: 79 }]} />,
  },
];

/** 자동 짝짓기에 읽으려 했던 것: 증명서 · 형식승인표 · 사진 속 촬영 정보(실제 현장 사진 조각) */
function ReadClues() {
  return (
    <div className="flex h-full gap-[0.7rem]">
      <figure className="relative h-full w-[12.4rem] overflow-hidden rounded-[0.9rem] ring-1 ring-white/10">
        <img src={asset('real/cert.jpg')} alt="정도검사 증명서 사진 조각: 형식승인번호 · 제조번호" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <figcaption data-overlay className="absolute top-[0.5rem] left-[0.5rem] rounded-[0.4rem] bg-night/85 px-[0.7rem] py-[0.2rem] text-[1.25rem] font-bold">증명서</figcaption>
      </figure>
      <div className="flex h-full w-[14.6rem] flex-col gap-[0.7rem]">
        <figure className="relative h-[6.8rem] shrink-0 overflow-hidden rounded-[0.9rem] ring-1 ring-white/10">
          <img src={asset('real/type_plate.jpg')} alt="형식승인표 사진 조각: 제작회사 · 형식승인번호 · 기기고유번호" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <figcaption data-overlay className="absolute top-[0.5rem] left-[0.5rem] rounded-[0.4rem] bg-night/85 px-[0.7rem] py-[0.2rem] text-[1.25rem] font-bold">형식승인표</figcaption>
        </figure>
        <figure className="relative h-[4rem] shrink-0 overflow-hidden rounded-[0.9rem] bg-black ring-1 ring-white/10">
          <img src={asset('real/photo_stamp.jpg')} alt="사진에 찍힌 촬영 정보: 접수번호와 촬영 시각" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        </figure>
        <div className="flex flex-1 items-center justify-center rounded-[0.9rem] bg-x/10 ring-1 ring-x/30">
          <span className="text-[1.45rem] font-extrabold whitespace-nowrap text-x">읽어서 → -01 · -02</span>
        </div>
      </div>
    </div>
  );
}

function Fixes({ step }: SlideProps) {
  return <Lessons step={step} title="들은 말대로, *하나씩 고쳤습니다*" items={LESSONS} />;
}

const SIX: (OpScreen & { t: string; s: string })[] = [
  { t: '프로그램 실행', s: '시험 목록에서 [새 시험]', img: 'ui/x01_list.jpg', alt: '시험 목록', click: [93.3, 96.3] },
  { t: '접수번호 + 수량', s: '', img: 'ui/x02_new.jpg', alt: '새 시험: 접수번호와 수량', click: [60.1, 65] },
  { t: '세부번호마다 사진', s: '', img: 'ui/x04_room.jpg', alt: '세부번호에 사진 폴더 넣기', click: [62.5, 58.6] },
  { t: 'OCR + 승인정보', s: '', img: 'ui/x05_read.jpg', alt: '사진에서 읽은 값과 엑셀 한 줄', click: [32, 27.7] },
  { t: '육안 검토 · 수정', s: '', img: 'ui/x06_stop.jpg', alt: '멈춘 칸 확인', click: [81.5, 96] },
  { t: '출력', s: '', img: 'ui/x09_done.jpg', alt: '최종 출력 완료', click: [57.8, 65] },
];

/** 연구원님이 말씀하신 순서 그대로. 넘길 때마다 화면 속 단추를 누르고 다음 화면이 열린다 */
function Six({ step }: SlideProps) {
  const at = Math.min(step, SIX.length - 1);
  return (
    <Body tight className="flex flex-col">
      <Title text="그래서 화면도, *연구원님이 말씀하신 순서 그대로*" className="text-[3.8rem]" />
      <div className="mt-[1.8rem] grid min-h-0 flex-1 grid-cols-[74rem_1fr] items-start gap-[2.4rem]">
        <Step on delay={0.2}>
          <Operate screens={SIX} at={at} />
        </Step>
        <div className="flex flex-col gap-[0.3rem]">
          {SIX.map((s, i) => (
            <Step key={s.t} on delay={0.4 + i * 0.06} x={20} y={0} className="relative rounded-[1.2rem] px-[1.4rem] py-[0.9rem]">
              {i === at && <motion.span layoutId="six-active" className="absolute inset-0 rounded-[1.2rem] bg-accent/15 ring-1 ring-accent/60" transition={{ type: 'spring', stiffness: 340, damping: 32 }} />}
              <div className="relative flex items-baseline gap-[1rem]">
                <span className={`text-[2rem] font-extrabold tabular-nums ${i === at ? 'text-accent' : i < at ? 'text-sub' : 'text-faint'}`}>{i + 1}</span>
                <div className="min-w-0">
                  <p className={`text-[1.9rem] font-extrabold whitespace-nowrap transition-colors duration-300 ${i === at ? 'text-ink' : i < at ? 'text-sub' : 'text-faint'}`}>{s.t}</p>
                  <AnimatePresence initial={false}>
                    {i === at && s.s && (
                      <motion.p
                        className="overflow-hidden text-[1.4rem] leading-[1.35] font-semibold text-sub"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        {s.s}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Step>
          ))}
        </div>
      </div>
    </Body>
  );
}

function DemoSlide() {
  return (
    <>
      <Body className="flex flex-col">
        <Title text="시연 ① *시료채취 · 먼지*, 사진 폴더부터 결과 엑셀까지" className="text-[4rem]" />
        <Reveal delay={0.4} className="mt-[1rem] text-[1.8rem] font-semibold text-sub">
          최신 설치 파일 · 실제 기록부 스캔 9쪽 · 실제 현장 사진 · 45초
        </Reveal>
      </Body>
      <DemoStage src="videos/sampling.mp4" poster="videos/sampling.jpg" label="시료채취 · 먼지 기능 소개 영상: 접수번호와 수량, 기록부 PDF, 세부번호마다 사진 폴더, 판독과 멈춘 칸, 최종 출력" />
    </>
  );
}

export const SAMPLE: SlideDef[] = [
  {
    id: 'sample-open',
    section: 'sample',
    opener: true,
    steps: 1,
    notes: '첫 번째 과제, 한인규 연구원님의 시료채취 · 먼지입니다.',
    Component: Open,
  },
  PROBLEM,
  {
    id: 'sample-ask',
    section: 'sample',
    title: '요청',
    stage: 'ask',
    steps: 3,
    notes: '그래서 시료채취 · 먼지에서 연구원님께서 요청하신 것은 세 가지였습니다. 장비 화면 사진 속 결과값을 OCR로 읽고,\n(다음) 형식승인표와 증명서 사진에서 승인번호, 제조사, 제조번호를 가져오고,\n(다음) 결과를 CSV와 엑셀 수식까지 넣어 출력하는 것입니다.',
    images: [asset('raw/p1.jpg'), asset('raw/p2.jpg')],
    Component: Ask,
  },
  {
    id: 'sample-first',
    section: 'sample',
    title: '처음 만든 것',
    stage: 'first',
    steps: 1,
    notes: '저희가 처음 만든 것입니다. 11월에는 현장에서 휴대폰으로 장비 사진을 찍고, 사무실 화면에서 사진과 값을 대조하는 두 화면으로 만들었습니다.',
    images: ['old/v1_phone.jpg', 'old/v1_office.jpg'].map(asset),
    Component: First,
  },
  {
    id: 'sample-pivot',
    section: 'sample',
    title: '12월 4일 미팅',
    stage: 'fix',
    steps: 2,
    notes: '12월 4일 미팅에서 이 첫 판을 보여 드렸습니다. 돌아온 답은 너무 넓다였습니다. 휴대폰 업로드와 서버까지, 저희가 범위를 너무 넓게 잡았던 것입니다. 연구원님께서는 그 나머지는 없어도 된다, 너무 넓게 하지 말라고 하셨습니다.\n(다음) 그 자리에서 연구원님께서 직접 순서를 짚어 주셨습니다. 노트북에서 프로그램을 켜고, 접수번호를 치고, 장비 사진을 넣으면 값이 칸에 들어가고, 다음 장비로 넘어가 반복하고, 마지막에 최종 출력을 누르면 엑셀 한 파일에 장비 한 대가 한 줄로 나오는 것입니다. 그래서 저희는 방향성을 수정했습니다. 이 순서대로 노트북 프로그램 하나를 다시 만들었습니다.',
    images: [asset('raw/p3.jpg')],
    Component: Pivot,
  },
  {
    id: 'sample-break',
    section: 'sample',
    title: '12월 11일 미팅',
    stage: 'fix',
    steps: 2,
    notes: '그렇게 다시 만든 것이 12월 초의 0.1.8입니다. 장비 한 대마다 접수번호, 기록부, 장비 사진, 확인 네 단계를 거치고, 다음 장비로 넘어가 반복합니다. 이 0.1.8을 들고 12월 11일 미팅에 갔고, 연구원님께서 그 자리에서 직접 써 보셨습니다.\n(다음) 그런데 미팅을 하고 보니, 저희가 예상한 것이 아니었습니다. 저희는 완전 자동화를 생각했는데, 연구원님은 사람이 하는 게 맞다고 하셨습니다.',
    images: ['ui/o03_first.jpg', 'ui/o05b.jpg'].map(asset),
    Component: Break,
  },
  {
    id: 'sample-gap',
    section: 'sample',
    title: '입장 차이',
    stage: 'fix',
    steps: 3,
    notes: '개발하는 저희와, 실제로 쓰시는 연구원님 사이에 입장 차이, 이해도 차이가 있었습니다. 저희는 완전 자동화, 많은 기능, 단계마다 넘어가는 화면을 생각했습니다.\n(다음) 그런데 쓰는 입장에서 원하신 것은 달랐습니다. 사람이 확인할 자리는 남기고, 필요한 것만 단순하게, 한 화면에서 끝내는 것이었습니다.\n(다음) 그래서 그 뒤로 저희의 주된 과제는, 기능을 더하는 것이 아니라 이 차이를 줄이는 것이 됐습니다.',
    Component: Gap,
  },
  {
    id: 'sample-fixes',
    section: 'sample',
    title: '요구사항 반영',
    stage: 'fix',
    steps: 6,
    notes: '그때 들은 말을 하나씩 짚어 보겠습니다. 첫째, 접수번호 옆에 수량 칸을 만들어 달라고 하셨습니다. 저희는 장비를 한 대씩 추가하게 만들었습니다.\n(다음) 그래서 접수번호와 수량을 넣으면 세부번호가 한 번에 만들어지게 바꿨습니다.\n(다음) 둘째, 사진 파일은 직접 찾아서 넣겠다고 하셨습니다. 저희는 기록부를 넣고 사진만 올리면, 형식승인표와 증명서, 사진에 찍힌 촬영 정보를 읽어 -01, -02 장비에 사진을 자동으로 짝지어 주려 했습니다.\n(다음) 그래서 세부번호마다 사진 폴더를 사람이 1대 1로 넣게 했습니다. 자동 짝짓기는 하지 않습니다.\n(다음) 셋째, 세부 접수를 하나 누르면 바로 보이고, 이 화면 안에서 다 움직일 수 있게 해 달라고 하셨습니다. 0.1.8은 장비 한 대를 끝까지 넘겨야 다음 장비로 갈 수 있었습니다.\n(다음) 그래서 세부번호를 누르면 바로 그 장비로 가고, 한 화면에서 다른 장비의 사진으로 옮겨 갈 수 있게 했습니다.',
    images: ['ui/x02_new.jpg', 'ui/x04_room.jpg', 'ui/o03_first.jpg', 'ui/s9_units.jpg', 'real/cert.jpg', 'real/type_plate.jpg', 'real/photo_stamp.jpg'].map(asset),
    Component: Fixes,
  },
  {
    id: 'sample-six',
    section: 'sample',
    title: '최종본',
    stage: 'done',
    steps: 6,
    notes: '그렇게 해서 최종적으로 나온 프로그램입니다. 연구원님께서 직접 정리해 주신 업무 순서가 있었고, 화면을 그 순서 그대로 만들었습니다. 모두 실제 프로그램 화면입니다. 하나: 프로그램을 실행하면 시험 목록이 나오고, 새 시험을 누릅니다.\n(다음) 둘: 접수번호와 수량을 넣습니다.\n(다음) 셋: 세부번호마다 사진 폴더를 넣습니다.\n(다음) 넷: OCR과 승인정보를 읽습니다.\n(다음) 다섯: 육안으로 검토하고 고칩니다.\n(다음) 여섯: 출력합니다.',
    images: SIX.map((s) => asset(s.img)),
    Component: Six,
  },
  {
    id: 'sample-demo',
    section: 'sample',
    title: '시연',
    stage: 'done',
    steps: 1,
    notes: '기능 소개 영상입니다(저절로 화면 가득 커지고, 끝나면 돌아옵니다 · K로 멈춤 · 재생). 최신 설치 파일을 실제 기록부 스캔 9쪽과 실제 현장 사진으로 조작해 찍은 화면입니다. 장비 화면 사진 속 1.0306이 결과 엑셀 칸으로 들어가는 장면으로 시작합니다.\n접수번호와 수량 9를 넣으면 세부번호 -1부터 -9가 한 번에 만들어지고, 기록부 PDF 하나를 넣으면 쪽마다 읽어 -1부터 -9에 차례로 붙습니다.\n세부번호마다 사진 폴더는 사람이 넣고, 사진에서 찾은 숫자 자리와 엑셀 칸 값이 나란히 보입니다. 기록부에서 읽은 칸은 읽은 자리를 함께 보여 줍니다.\n흐려서 모르는 칸은 넣지 않고 멈추고, 사람이 보고 넣으면 표시가 남습니다. 출력 전에 빈칸까지 먼저 보여 주고, 결과 엑셀과 CSV, 세부번호별 사진 압축을 만듭니다.',
    Component: DemoSlide,
  },
];
