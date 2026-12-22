// 마무리: 두 연구원님의 현장에서 달라지는 것(셋씩) → 감사합니다

import { motion } from 'motion/react';
import { asset, CONFIG } from '../config';
import type { SlideDef, SlideProps } from '../deck/types';
import { EASE, Reveal, Strike, Words } from '../ui/motion';
import { Arrow, Body, Crop, Step, Title } from './kit';

interface Change {
  was: string;
  now: string;
  s: string;
  src: string;
  rect: { x: number; y: number; w: number; h: number };
  alt: string;
}

/** 달라지는 것: 연구원님마다 셋씩. 그림은 최종판 화면의 해당 부분(원본 1600×900 픽셀 기준으로 자름) */
const CHANGES: { who: string; task: string; items: Change[] }[] = [
  {
    who: '한인규 연구원님',
    task: '시료채취 · 먼지',
    items: [
      { was: '옮겨 적기', now: '확인만', s: '채워진 값을 사진과 맞춰 봐요', src: 'ui/x05_read.jpg', rect: { x: 900, y: 200, w: 700, h: 394 }, alt: '사진에서 읽은 값이 엑셀 한 줄에 들어간 화면' },
      { was: '기록부 타이핑', now: '스캔 한 번에', s: 'PDF 하나로 여러 대의 날짜까지', src: 'ui/s9_stop.jpg', rect: { x: 610, y: 300, w: 590, h: 332 }, alt: '기록부 스캔에서 찾은 직전 검사일 자리' },
      { was: '장비마다 따로 정리', now: '엑셀 한 파일로', s: '장비 1대가 한 줄, 사진도 번호별로', src: 'ui/x09_done.jpg', rect: { x: 722, y: 313, w: 560, h: 315 }, alt: '최종 출력을 만든 화면: 엑셀 · CSV · 사진 압축' },
    ],
  },
  {
    who: '홍남선 연구원님',
    task: '유속계',
    items: [
      { was: 'CSV 모아 계산', now: '넣으면 판정까지', s: '여섯 개로 세 시험을 저절로 계산', src: 'flow/c6_in.jpg', rect: { x: 456, y: 92, w: 700, h: 394 }, alt: '풍동 결과 화면: CSV 6개로 나온 종합 적합' },
      { was: '서류마다 다시 쓰기', now: '한 번만 넣기', s: '성적서 · 시험일지 · Claydox에 같은 값', src: 'flow/d3_journal.jpg', rect: { x: 178, y: 118, w: 1422, h: 800 }, alt: '유속계 서류 단계: 한 번 넣은 값으로 만들어진 서류 네 개' },
      { was: '지난 기록 뒤지기', now: '기기번호로 바로', s: '결과 · 서류 · 사진을 한 화면에', src: 'flow/h2_detail.jpg', rect: { x: 484, y: 180, w: 1108, h: 623 }, alt: '과거 데이터 조회: 기기번호로 찾은 지난 검사의 결과와 서류, 사진' },
    ],
  },
];

/** 연구원님마다 한 판. 넘기면 옆 판이 열리고, 지금 하시던 일에 줄이 그어지며 바뀐 것이 나온다 */
function Changes({ step }: SlideProps) {
  return (
    <Body tight className="flex flex-col">
      <Title text="두 연구원님의 현장은 *이렇게 달라집니다*" className="text-[4.2rem]" />
      <div className="mt-auto grid grid-cols-2 gap-[2.4rem]">
        {CHANGES.map((g, k) => {
          const on = step >= k;
          return (
            <Step key={g.who} on={on} delay={0.2} className="rounded-[2rem] bg-surface p-[1.8rem] ring-1 ring-white/5">
              <div className="flex items-baseline justify-between px-[0.6rem]">
                <p className="text-[2.3rem] font-extrabold tracking-[-0.02em]">{g.who}</p>
                <p className="text-[1.6rem] font-bold text-accent">{g.task}</p>
              </div>
              <div className="mt-[1.3rem] flex flex-col gap-[1rem]">
                {g.items.map((c, i) => (
                  <div key={c.was} className="grid h-[10.4rem] grid-cols-[1fr_15rem] items-center gap-[1.4rem] rounded-[1.4rem] bg-raised py-[0.9rem] pr-[1rem] pl-[1.8rem]">
                    <div className="min-w-0">
                      <p className="text-[1.6rem] font-bold text-sub">
                        <Strike show={on} delay={0.7 + i * 0.35}>
                          {c.was}
                        </Strike>
                      </p>
                      <motion.div initial={{ opacity: 0, x: -14 }} animate={on ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }} transition={{ duration: 0.55, ease: EASE, delay: on ? 0.95 + i * 0.35 : 0 }}>
                        <p className="mt-[0.3rem] flex items-center gap-[0.8rem] text-[2.5rem] leading-[1.2] font-extrabold tracking-[-0.02em] whitespace-nowrap">
                          <Arrow className="h-[2rem] w-[2rem] text-accent" />
                          {c.now}
                        </p>
                        <p className="mt-[0.4rem] text-[1.4rem] font-semibold whitespace-nowrap text-sub">{c.s}</p>
                      </motion.div>
                    </div>
                    <Crop src={c.src} alt={c.alt} rect={c.rect} width={15} />
                  </div>
                ))}
              </div>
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
          <Words text="하시던 일은 그대로, *기록만 자동으로*" delay={0.3} />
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
    steps: 2,
    notes: '두 연구원님의 현장이 이렇게 달라집니다. 먼저 한인규 연구원님의 시료채취 · 먼지입니다. 사진을 보고 옮겨 적던 일이, 채워진 값을 확인하는 일로 바뀝니다. 기록부는 타이핑하지 않고 스캔 PDF 하나로 여러 대의 날짜까지 들어갑니다. 장비마다 따로 정리하던 결과는 장비 한 대가 한 줄인 엑셀 한 파일로 나오고, 사진도 세부번호별로 묶입니다.\n(다음) 홍남선 연구원님의 유속계입니다. CSV를 모아 계산하던 일이, 여섯 개를 넣으면 판정까지 나오는 것으로 바뀝니다. 한 번 넣은 값은 성적서, 시험일지, Claydox 엑셀에 같이 들어가고, 지난 검사는 기기번호로 바로 찾아 결과와 서류, 사진을 한 화면에서 봅니다.',
    images: CHANGES.flatMap((g) => g.items.map((c) => asset(c.src))),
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
