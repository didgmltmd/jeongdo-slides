// 과제 1 · 판독 연구: 시연에서 본 판독이 어떻게 틀리지 않게 됐나 — 핵심 두 장(읽는 방식 · 실제 자료로 잰 결과)
// 숫자 출처: 실사진 LCD 평가(12/14 장비 4종 648장 · 600칸, 앱 판독 경로), 로컬판 인계 검증(12/16~17 · 기록부 9쪽 · 합성 화면 63건)

import { motion } from 'motion/react';
import { asset } from '../config';
import { Opener } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { EASE, Strike } from '../ui/motion';
import { Body, Step, Title } from './kit';

function Open() {
  return <Opener section="ocr" title="틀린 값보다 *빈칸이 낫습니다*" sub="방금 시연에서 보신 판독을 조금 더 자세히 말씀드리겠습니다" />;
}

const PIPE = [
  { t: '화면 찾기', s: '장비별 화면 배치 확인', img: ['ocr/o1_photo.jpg'] },
  { t: 'LCD 펴기', s: '네 모서리 → 정면으로', img: ['ocr/o2_lcd.jpg'] },
  { t: '숫자 칸 자르기', s: '항목 · 단위도 함께 확인', img: ['ocr/o3_lcdbox.jpg'] },
  { t: '세 번 읽기', s: '그대로 · 대비 · 여백', img: ['ocr/v_raw.png', 'ocr/v_con.png', 'ocr/v_pad.png'] },
];

/** 읽는 방식: 사진 → 펴기 → 숫자 칸 → 세 번 읽기 → 읽힌 값이 모두 같고(두 번 이상) 검사도 통과하면 넣고, 아니면 빈칸(인계본 reading/lcd.py _consensus). 아래 띠는 노트북에 넣은 판독기 */
function How({ step }: SlideProps) {
  return (
    <Body className="flex flex-col">
      <Title text="세 번 읽어 *하나라도 다르면* 넣지 않습니다" className="text-[4.4rem]" />
      <div className="mt-auto grid grid-cols-[repeat(4,1fr)_1.1fr] items-stretch gap-[1.4rem]">
        {PIPE.map((p, i) => {
          const on = step >= (i < 2 ? 0 : 1);
          return (
            <Step key={p.t} on={on} delay={(i % 2) * 0.18 + 0.2} className="flex flex-col rounded-[1.8rem] bg-surface p-[1.6rem] ring-1 ring-white/5">
              <div className="flex h-[15rem] flex-col items-center justify-center gap-[0.6rem] overflow-hidden rounded-[1rem] bg-black/40">
                {p.img.map((src, j) => (
                  <motion.img
                    key={src}
                    src={asset(src)}
                    alt=""
                    draggable={false}
                    className={p.img.length > 1 ? 'h-[4rem] w-auto rounded-[0.3rem]' : 'max-h-full max-w-full object-contain'}
                    initial={{ opacity: 0, x: -12 }}
                    animate={on ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                    transition={{ duration: 0.5, ease: EASE, delay: on ? 0.45 + j * 0.18 : 0 }}
                  />
                ))}
              </div>
              <p className="mt-[1.3rem] text-[2.1rem] font-extrabold">
                <span className="mr-[0.6rem] text-accent tabular-nums">{i + 1}</span>
                {p.t}
              </p>
              <p className="mt-[0.3rem] text-[1.5rem] leading-[1.35] font-semibold text-sub">{p.s}</p>
            </Step>
          );
        })}
        <div className="flex flex-col gap-[1.4rem]">
          <Step on={step >= 2} delay={0.2} className="flex flex-1 flex-col rounded-[1.8rem] bg-ok/10 p-[1.8rem] ring-1 ring-ok/40">
            <p className="text-[1.6rem] leading-[1.35] font-bold text-ok">
              읽힌 값이 모두 같고
              <br />
              단위 · 부호까지 맞으면
            </p>
            <p className="mt-auto text-[4.2rem] leading-none font-extrabold tabular-nums">1.0306</p>
            <p className="mt-[0.5rem] text-[1.5rem] font-semibold text-sub">값을 넣어요</p>
          </Step>
          <Step on={step >= 2} delay={0.45} className="flex flex-1 flex-col rounded-[1.8rem] bg-x/10 p-[1.8rem] ring-1 ring-x/40">
            <p className="text-[1.6rem] leading-[1.35] font-bold text-x">
              하나라도 다르거나
              <br />
              단위 · 부호가 틀리면
            </p>
            <p className="mt-auto text-[4.2rem] leading-none font-extrabold">빈칸</p>
            <p className="mt-[0.5rem] text-[1.5rem] font-semibold text-sub">사람이 사진을 보고 넣어요</p>
          </Step>
        </div>
      </div>
      <Step on={step >= 2} delay={0.8} className="mt-[1.6rem] flex items-center justify-between gap-[1.6rem] rounded-[1.6rem] bg-surface px-[2.4rem] py-[1.4rem] ring-1 ring-white/5">
        <p className="shrink-0 text-[1.5rem] font-bold text-sub">노트북에 넣은 판독기</p>
        <p className="text-[1.7rem] font-extrabold whitespace-nowrap text-sub">
          <Strike show={step >= 2} delay={1.3}>
            Qwen3-VL 2B · 1.55GB · 사진 1장 2.93초
          </Strike>
        </p>
        <span className="text-[2.2rem] font-extrabold text-accent">→</span>
        <p className="text-[2rem] font-extrabold whitespace-nowrap">
          PP-OCRv6 Small · <span className="text-accent">32MB · 0.82초</span>
        </p>
      </Step>
    </Body>
  );
}

const PROOF = [
  { t: 'LCD 실사진', s: '장비 4종 · 648장 · 600칸', auto: 429, total: 600, autoLabel: '자동 입력', restLabel: '사람 확인' },
  { t: '직접 만든 함정 화면', s: '부호 · 단위 · 다른 줄 63건', auto: 23, total: 63, autoLabel: '자동 입력', restLabel: '멈춤', note: '처음엔 틀린 값 9건 → 고친 뒤 0' },
] as const;

const RECORD = ['제조번호', '취득일', '최초 검사일', '직전 검사일'];

/** 실제 자료로 잰 결과: LCD 실사진 · 기록부 실제 스캔 · 직접 만든 합성 화면. 셋 다 자동으로 넣은 값 중 틀린 값은 0 */
function Proof({ step }: SlideProps) {
  return (
    <Body className="flex flex-col">
      <Title text="실제 자료로 재 보니 *틀리게 넣은 값은 하나도 없었습니다*" className="text-[3.8rem]" />
      <div className="mt-auto grid grid-cols-[1fr_26rem] items-stretch gap-[3rem]">
        <div className="flex flex-col gap-[1.2rem]">
          <Bar r={PROOF[0]} delay={0.3} />
          <Step on delay={0.5} className="rounded-[1.8rem] bg-surface px-[2.2rem] py-[1.5rem] ring-1 ring-white/5">
            <p className="text-[1.9rem] leading-[1.2] font-extrabold">
              기록부 실제 스캔<span className="ml-[1rem] text-[1.5rem] font-bold text-sub">9쪽</span>
            </p>
            <div className="mt-[1rem] grid grid-cols-4 gap-[0.8rem]">
              {RECORD.map((c, i) => (
                <motion.div
                  key={c}
                  className="flex items-baseline justify-between rounded-[1rem] bg-accent/12 px-[1.4rem] py-[0.8rem] ring-1 ring-accent/30"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.8 + i * 0.1 }}
                >
                  <span className="text-[1.5rem] font-bold whitespace-nowrap">{c}</span>
                  <span className="text-[2.2rem] font-extrabold text-accent tabular-nums">9/9</span>
                </motion.div>
              ))}
            </div>
          </Step>
          <Bar r={PROOF[1]} delay={0.7} />
        </div>
        <Step on={step >= 1} y={0} className="flex flex-col items-center justify-center rounded-[2.4rem] bg-accent/12 p-[2.4rem] ring-1 ring-accent/50">
          <motion.p
            className="text-[14rem] leading-none font-extrabold tracking-[-0.05em] text-accent"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={step >= 1 ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: step >= 1 ? 0.2 : 0 }}
          >
            0
          </motion.p>
          <p className="mt-[1rem] text-center text-[2rem] leading-[1.35] font-extrabold">
            자동으로 넣은 값 중
            <br />
            틀린 값
          </p>
        </Step>
      </div>
      <motion.p data-fine-print className="mt-[1.2rem] text-[1.3rem] leading-[1.5] font-semibold text-faint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        실사진 정답은 사람이 눈으로 읽은 값 · 기록부 9쪽은 같은 견본으로 보완한 뒤 다시 잰 값이라, 현장 사진으로 계속 확인합니다 · 함정 화면은 실제 사진이 아닌 합성 그림
      </motion.p>
    </Body>
  );
}

function Bar({ r, delay }: { r: (typeof PROOF)[number]; delay: number }) {
  const pct = (r.auto / r.total) * 100;
  return (
    <Step on delay={delay} className="rounded-[1.8rem] bg-surface px-[2.2rem] py-[1.5rem] ring-1 ring-white/5">
      <p className="flex items-baseline text-[1.9rem] leading-[1.2] font-extrabold">
        {r.t}
        <span className="ml-[1rem] text-[1.5rem] font-bold text-sub">{r.s}</span>
        {'note' in r && <span className="ml-auto text-[1.5rem] font-bold text-x">{r.note}</span>}
      </p>
      <div className="mt-[1rem] flex h-[4.4rem] overflow-hidden rounded-[1rem] text-[1.6rem] font-bold">
        <motion.div
          className="flex items-center gap-[0.8rem] bg-accent px-[1.6rem] whitespace-nowrap text-night"
          initial={{ width: '0%' }}
          animate={{ width: `${Math.max(pct, 28)}%` }}
          transition={{ duration: 1.2, ease: EASE, delay: delay + 0.3 }}
        >
          <b className="text-[2.3rem] font-extrabold tabular-nums">{r.auto}</b> {r.autoLabel}
        </motion.div>
        <div className="flex flex-1 items-center gap-[0.8rem] bg-white/10 px-[1.6rem] whitespace-nowrap">
          <b className="text-[2.3rem] font-extrabold tabular-nums">{r.total - r.auto}</b> {r.restLabel}
        </div>
      </div>
    </Step>
  );
}

export const OCR: SlideDef[] = [
  {
    id: 'ocr-open',
    section: 'ocr',
    opener: true,
    steps: 1,
    notes: '시연에서 본 판독이 어떻게 틀리지 않게 됐는지, 핵심만 따로 보여 드리겠습니다. 원칙은 하나였습니다. 틀린 값보다 빈칸.',
    Component: Open,
  },
  {
    id: 'ocr-how',
    section: 'ocr',
    title: '읽는 방식',
    steps: 3,
    notes: '먼저 사진에서 장비 화면을 찾고, 비스듬한 LCD는 네 모서리를 찾아 정면처럼 폅니다.\n(다음) 항목 이름 Avg와 단위 L/min을 확인한 뒤 같은 줄의 숫자 칸만 다시 잘라, 그대로, 대비를 높여서, 여백을 넓혀서 세 번 읽습니다.\n(다음) 또렷하게 읽힌 값이 두 번 이상이고 모두 같아야 하고, 자릿수, 단위, 부호까지 맞아야 넣습니다. 두 번이 같아도 나머지 한 번이 다른 값으로 읽히면 넣지 않습니다. 빈칸으로 두고 사람이 사진을 보고 넣습니다. 판독기는 처음 쓰던 큰 모델 Qwen3-VL 2B 대신 32MB짜리 PP-OCRv6 Small을 노트북에 넣었고, 사진 한 장을 0.82초에 읽습니다.',
    images: PIPE.flatMap((p) => p.img).map(asset),
    Component: How,
  },
  {
    id: 'ocr-proof',
    section: 'ocr',
    title: '실제 자료로 잰 결과',
    steps: 2,
    notes: '실제 자료로 재 봤습니다. 장비 4종의 LCD 실사진 648장, 600칸에서 원본 사진을 그대로 넣었을 때 429칸을 자동으로 넣었고, 나머지 171칸은 사람이 확인하도록 멈췄습니다. 실제 기록부 스캔 9쪽에서는 제조번호, 취득일, 최초 검사일, 직전 검사일을 9쪽 모두 맞게 읽었습니다. 그리고 실제 사진과 별도로, 부호나 단위, 다른 줄 숫자를 일부러 섞은 합성 화면 63건을 저희가 직접 만들어 시험했습니다. 여기서는 처음에 틀린 값 9건이 들어갔는데, 고친 뒤에는 23건만 넣고 40건은 멈췄습니다.\n(다음) 세 경우 모두 자동으로 넣은 값 중 틀린 값은 0이었습니다. 다만 실사진 정답은 저희가 눈으로 읽은 값이고, 기록부 9쪽은 같은 견본으로 보완한 뒤 다시 잰 값이라 현장 사진으로 계속 확인하겠습니다.',
    Component: Proof,
  },
];
