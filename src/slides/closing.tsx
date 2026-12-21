// 마무리: 현장에서 달라지는 세 가지 → 감사합니다

import { motion } from 'motion/react';
import { asset, CONFIG } from '../config';
import type { SlideDef, SlideProps } from '../deck/types';
import { EASE, Reveal, Strike, Words } from '../ui/motion';
import { Arrow, Body, Crop, Step, Title } from './kit';

/** 달라지는 것 셋. 그림은 최종판 화면의 해당 부분(원본 1600×900 픽셀 기준으로 자름) */
const CHANGES = [
  { was: '옮겨 적기', now: '확인만', s: '프로그램이 채운 값을 사진과 맞춰 봐요', src: 'ui/x05_read.jpg', rect: { x: 900, y: 200, w: 700, h: 394 }, alt: '사진에서 읽은 값이 엑셀 한 줄에 들어간 화면' },
  { was: '숨어 있던 실수', now: '빈칸으로 드러남', s: '모르는 칸은 비워 두고, 출력 전에 몇 칸인지 보여 줘요', src: 'ui/s9_output.jpg', rect: { x: 448, y: 205, w: 704, h: 396 }, alt: '최종 출력 전 빈칸으로 나가는 칸 13을 보여 주는 화면' },
  { was: '사진 · 서류 정리', now: '저절로', s: '결과 엑셀 · 세부번호별 사진 압축 · 유속계 서류 네 개', src: 'ui/x09_done.jpg', rect: { x: 722, y: 313, w: 560, h: 315 }, alt: '최종 출력을 만든 화면: 엑셀 · CSV · 사진 압축' },
];

function Changes({ step }: SlideProps) {
  return (
    <Body tight className="flex flex-col">
      <Title text="현장에서 달라지는, *세 가지*" />
      <div className="mt-auto flex flex-col gap-[1.3rem]">
        {CHANGES.map((c, i) => {
          const on = step >= i;
          return (
            <Step key={c.was} on={on} delay={0.2} className="grid grid-cols-[3.4rem_21rem_3rem_1fr_17rem] items-center gap-[2.2rem] rounded-[2rem] bg-surface py-[1.3rem] pr-[1.3rem] pl-[2.8rem] ring-1 ring-white/5">
              <span className="text-[1.8rem] font-extrabold text-faint tabular-nums">0{i + 1}</span>
              <div>
                <p className="text-[1.4rem] font-bold text-faint">지금</p>
                <p className="mt-[0.3rem] text-[2.5rem] font-extrabold text-sub">
                  <Strike show={on} delay={0.7}>
                    {c.was}
                  </Strike>
                </p>
              </div>
              <motion.span className="text-accent" initial={{ opacity: 0 }} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? 1 : 0 }}>
                <Arrow className="h-[3rem] w-[3rem]" />
              </motion.span>
              <motion.div initial={{ opacity: 0, x: -16 }} animate={on ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }} transition={{ duration: 0.6, ease: EASE, delay: on ? 1.1 : 0 }}>
                <p className="text-[1.4rem] font-bold text-accent">정도현장</p>
                <p className="mt-[0.3rem] text-[3.2rem] leading-[1.15] font-extrabold tracking-[-0.02em]">{c.now}</p>
                <p className="mt-[0.4rem] text-[1.6rem] font-semibold text-sub">{c.s}</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }} transition={{ duration: 0.6, ease: EASE, delay: on ? 1.3 : 0 }}>
                <Crop src={c.src} alt={c.alt} rect={c.rect} width={17} />
              </motion.div>
            </Step>
          );
        })}
      </div>
    </Body>
  );
}

const MOSAIC = ['raw/p1.jpg', 'raw/p3.jpg', 'real/a3.jpg', 'real/d2.jpg', 'raw/p2.jpg', 'real/d5.jpg', 'raw/p6.jpg', 'real/a1.jpg'];

function End() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 opacity-[0.16]" aria-hidden="true">
        {MOSAIC.map((p, i) => (
          <motion.div
            key={p}
            className="h-full w-full bg-cover bg-center grayscale"
            style={{ backgroundImage: `url(${asset(p)})` }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: i * 0.08 }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(6_23_38/0.55)_0%,rgb(6_23_38/0.95)_75%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Reveal delay={0.1} className="text-[2rem] font-bold text-sub">
          시료채취 · 먼지부터 유속계까지
        </Reveal>
        <p className="mt-[1.6rem] text-[4.6rem] font-extrabold tracking-[-0.03em]">
          <Words text="사진을 넣으면, *기록이 끝납니다*" delay={0.3} />
        </p>
        <Reveal delay={0.9} className="mt-[3rem] h-[0.4rem] w-[8rem] rounded-full bg-accent">
          <span />
        </Reveal>
        <h1 className="mt-[3rem] text-[10rem] leading-none font-extrabold tracking-[-0.04em]">
          <Words text="감사합니다" delay={1.1} />
        </h1>
        <Reveal delay={1.5} className="mt-[2.4rem] text-[2.2rem] font-bold text-sub">
          Q&amp;A · 정도현장 팀 · {CONFIG.event} · {CONFIG.org}
        </Reveal>
        <Reveal delay={1.8} className="mt-[3.2rem] inline-flex items-center gap-[2rem] rounded-[1.2rem] bg-white px-[2rem] py-[1.2rem]">
          <img src={asset('logo/ktl.png')} alt="한국산업기술시험원" className="h-[2.6rem] w-auto" />
          <span className="h-[2.4rem] w-px bg-night/20" />
          <img src={asset('logo/yonam.png')} alt="연암공과대학교" className="h-[2.4rem] w-auto" />
        </Reveal>
      </div>
    </div>
  );
}

export const CLOSING: SlideDef[] = [
  {
    id: 'changes',
    section: 'closing',
    title: '현장에서 달라지는 것',
    steps: 3,
    notes: '현장에서 달라지는 것은 세 가지입니다. 사진을 보고 옮겨 적던 일이, 프로그램이 채운 값을 확인하는 일로 바뀝니다.\n(다음) 잘못 옮겨 적어 숨어 있던 실수 대신, 모르는 칸은 빈칸으로 남고 출력 전에 몇 칸인지 먼저 보여 줍니다.\n(다음) 그리고 결과 엑셀과 세부번호별 사진 압축, 유속계 서류 네 개는 프로그램이 저절로 만듭니다.',
    Component: Changes,
  },
  {
    id: 'end',
    section: 'closing',
    steps: 1,
    notes: '시료채취 · 먼지부터 유속계까지, 정도현장은 사진과 CSV를 넣으면 기록과 서류가 끝나도록 만들었습니다. 들어 주셔서 감사합니다. 질문 받겠습니다.',
    Component: End,
  },
];
