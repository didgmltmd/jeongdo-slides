// 과제 2 · 유속계(홍남선 연구원님): 요청서 → 요청서 그대로 만든 일곱 단계 → 녹음을 다시 듣고 사진부터 네 단계로 → 최종본 → 시연
// 최종본 화면과 수치는 최종판 실제 설치 파일에 받은 실제 자료(25-123456-01-1 연암공대 시험)를 넣어 만든 것.
// 요청서 그림은 12월 8일 받은 '유속계 자동화 프로그램 요청서' 1쪽 위쪽.

import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { asset } from '../config';
import { Opener } from '../deck/Roadmap';
import type { SlideDef, SlideProps } from '../deck/types';
import { CountUp, EASE, Reveal } from '../ui/motion';
import { Body, Crop, DemoStage, Heard, Kicker, mk, Operate, Shot, Step, Title, type Mark, type OpScreen } from './kit';

function Open() {
  return <Opener section="flow" title="유속계" sub="홍남선 연구원님" />;
}

/** 요청서 그림 위 표시(그림 크기에 대한 백분율). 1 = 순서도 여섯 칸, 2 = 발행 · 확인 후 잠금과 2차 판 */
const REQ_MARKS: Mark[] = [
  { n: 1, x: 1.6, y: 72.8, w: 81.3, h: 15 },
  { n: 2, x: 83.3, y: 72.8, w: 15.3, h: 26 },
];

/** 요청: 12월 8일 받은 요청서 실물. 순서도는 기기 준비부터 발행 · 잠금까지 여섯 단계 */
function Ask({ step }: SlideProps) {
  const marked = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <div className="flex items-end justify-between gap-[3rem]">
        <Title text="요청서에는, *발행까지 여섯 단계*" className="text-[3.8rem]" />
        <Reveal delay={0.7} className="mb-[0.5rem] shrink-0 rounded-full bg-surface px-[1.8rem] py-[0.8rem] ring-1 ring-white/5">
          <span className="text-[1.6rem] font-extrabold">12월 8일 · 요청서</span>
          <span className="ml-[1rem] text-[1.5rem] font-bold text-sub">실물 1쪽</span>
        </Reveal>
      </div>
      <Step on delay={0.25} className="relative mx-auto mt-[2rem] h-[42rem] overflow-hidden rounded-[1.2rem] bg-white shadow-[0_3rem_6rem_-1.5rem_rgb(0_0_0/0.7)] ring-1 ring-white/10" y={30}>
        <div className="relative h-full" style={{ aspectRatio: '1210 / 700' }}>
          <img src={asset('real/flow_request.jpg')} alt="유속계 자동화 프로그램 요청서 1쪽: 전체 흐름 네 줄과 프로그램 순서도 여섯 칸" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <div data-overlay className="absolute inset-0">
            <AnimatePresence>
              {marked &&
                REQ_MARKS.map((m, i) => (
                  <motion.span
                    key={m.n}
                    className="absolute rounded-[0.6rem] ring-[0.3rem] ring-accent"
                    style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.w}%`, height: `${m.h}%`, background: 'color-mix(in oklab, var(--accent) 10%, transparent)' }}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.35 }}
                  >
                    <span className="absolute -top-[1.3rem] -left-[1.3rem] flex h-[2.6rem] w-[2.6rem] items-center justify-center rounded-full bg-accent text-[1.4rem] font-extrabold text-night shadow-[0_0.4rem_1rem_rgb(0_0_0/0.4)]">{m.n}</span>
                  </motion.span>
                ))}
            </AnimatePresence>
          </div>
        </div>
      </Step>
    </Body>
  );
}

const F02_MARKS = [mk(1, 820, 107, 49, 114, 220), mk(2, 820, 236, 87, 333, 31)];

/** 처음 만든 것: 요청서 순서도를 그대로 옮긴 일곱 단계(접수번호부터) + 두 번째 모니터에 띄운 촬영 창 */
function First({ step }: SlideProps) {
  return (
    <Body tight className="flex flex-col">
      <Title text="처음엔, *요청서 그대로* 만들었습니다" className="text-[3.8rem]" />
      <div className="mt-[2rem] grid min-h-0 flex-1 grid-cols-[1fr_30rem] items-start gap-[2.4rem]">
        <Step on delay={0.2}>
          <Shot src="ui/f02.jpg" alt="처음 판 유속계: 왼쪽 일곱 단계와 접수번호 입력" marks={F02_MARKS} />
          <p className="mt-[0.9rem] text-[1.6rem] font-bold text-sub">
            <span className="mr-[0.6rem] text-accent">1</span>일곱 단계 · <span className="mx-[0.6rem] text-accent">2</span>접수번호를 넣어야 시작
          </p>
        </Step>
        <Step on={step >= 1} delay={0.15} x={30} y={0}>
          <Shot src="ui/f09.jpg" alt="처음 판 유속계: 두 번째 모니터에 띄운 촬영 창" />
          <p className="mt-[0.9rem] text-[1.6rem] leading-[1.4] font-bold text-sub">사진은 두 번째 모니터에 띄운 촬영 창에서</p>
          <p data-fine-print className="mt-[1.4rem] text-[1.3rem] font-semibold text-faint">
            처음 판 화면 · 예전 시연용 그림
          </p>
        </Step>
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
  { t: '노트북 한 대 · 프로그램 하나', q: '하나의 프로그램이 시험 시작부터 다', src: 'ui/fl_docs.jpg', rect: { x: 0, y: 40, w: 460, h: 259 } },
  { t: '웹캠으로, 화면 안에서 바로', q: '물리적으로 연결해서 바로바로 찍고 싶거든요', src: 'ui/fl_photo.jpg', rect: { x: 530, y: 112, w: 1070, h: 602 } },
  { t: '서류 네 개가 나오면 끝', q: '그게 완성되면 끝인 거예요', src: 'ui/fl_docs.jpg', rect: { x: 215, y: 170, w: 1380, h: 776 } },
];

/** 요구사항 반영: 녹음을 다시 들으니 실제 일하는 순서는 사진부터 → 일곱 단계가 네 단계로, 그리고 바꾼 것 셋 */
function Turn({ step }: SlideProps) {
  const fixed = step >= 1;
  return (
    <Body tight className="flex flex-col">
      <div className="relative h-[8.6rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={fixed ? 'after' : 'before'} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
            {fixed ? (
              <>
                <Kicker>12월 11일 · 들은 순서대로</Kicker>
                <Title text="그래서, *사진부터 네 단계로*" delay={0.3} className="text-[3.8rem]" />
              </>
            ) : (
              <>
                <Kicker>12월 11일 · 미팅 녹음을 다시 들어 보니</Kicker>
                <Title text="실제로 일하시는 순서는, *요청서와 달랐습니다*" className="text-[3.8rem]" />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-[2rem] grid min-h-0 flex-1 grid-cols-[34rem_1fr] items-start gap-[3rem]">
        <Heard delay={0.3}>
          장비가 왔어요. 설치를 해요. <span className="text-accent">설치를 하면서 증명서 사진 찍고, 전체 외관 사진 찍고</span> …
        </Heard>
        <div className="flex flex-col gap-[1.4rem]">
          <Step on delay={0.5} className="rounded-[1.6rem] bg-surface px-[2rem] py-[1.4rem] ring-1 ring-white/5">
            <p className="mb-[0.9rem] text-[1.5rem] font-bold text-sub">{fixed ? '사진부터 · 네 단계' : '요청서 그대로 · 일곱 단계 · 접수번호부터'}</p>
            <Squash on={fixed} />
          </Step>
          {TURNS.map((r, i) => (
            <Step key={r.t} on={fixed} delay={0.7 + i * 0.15} x={30} y={0} className="flex items-center gap-[1.8rem] rounded-[1.6rem] bg-surface p-[1.2rem] ring-1 ring-white/5">
              <Crop src={r.src} alt="" rect={r.rect} width={12.4} className="shrink-0" />
              <div className="min-w-0">
                <p className="text-[2.1rem] leading-[1.25] font-extrabold tracking-[-0.02em]">{r.t}</p>
                <p className="mt-[0.3rem] text-[1.45rem] font-semibold text-sub">“{r.q}”</p>
              </div>
            </Step>
          ))}
        </div>
      </div>
    </Body>
  );
}

const STAGES4: (OpScreen & { t: string })[] = [
  { t: '사진', img: 'ui/fl_photo.jpg', alt: '사진 단계: 웹캠으로 현장 점검표 촬영', click: [83.7, 96.3] },
  { t: '기기 정보', img: 'ui/fl_info.jpg', alt: '기기 정보 단계', click: [94.6, 96.3] },
  { t: '풍동 결과', img: 'ui/fl_csv.jpg', alt: '풍동 결과 단계: 세 시험과 종합 판정', click: [95.4, 96.3] },
  { t: '서류', img: 'ui/fl_docs.jpg', alt: '서류 단계: 만들어진 서류 네 개와 성적서 미리 보기', click: [86.4, 96.3] },
];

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
        <p className="text-[1.4rem] font-bold text-sub">CSV 6개가 폴더에 들어오면 저절로</p>
        {GAUGES.map((g, i) => (
          <div key={g.t}>
            <div className="flex items-baseline justify-between">
              <p className="text-[1.6rem] font-extrabold whitespace-nowrap">{g.t}</p>
              <p className="text-[1.9rem] font-extrabold whitespace-nowrap text-accent tabular-nums">
                <CountUp to={g.v} decimals={1} delay={0.4 + i * 0.2} />%<span className="ml-[0.4rem] text-[1.3rem] text-sub">/ {g.max.toFixed(1)}%</span>
              </p>
            </div>
            <div className="relative mt-[0.4rem] h-[0.9rem] rounded-full bg-white/8">
              <motion.div className="absolute inset-y-0 left-0 rounded-full bg-accent" initial={{ width: 0 }} animate={{ width: `${Math.max((g.v / g.max) * 100, 2)}%` }} transition={{ duration: 1, ease: EASE, delay: 0.4 + i * 0.2 }} />
            </div>
          </div>
        ))}
        <motion.p
          className="self-start rounded-[0.8rem] bg-ok px-[1.3rem] py-[0.3rem] text-[1.9rem] font-extrabold text-night"
          initial={{ scale: 1.8, rotate: -8, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 480, damping: 22, delay: 1.3 }}
        >
          적합
        </motion.p>
      </div>
    );
  return (
    <div className="flex flex-col gap-[0.8rem]">
      <div className="grid grid-cols-2 gap-[0.6rem]">
        {DOCS.map((d, i) => (
          <motion.div key={d.t} className="rounded-[1rem] bg-raised px-[1.1rem] py-[0.7rem]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.3 + i * 0.1 }}>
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

/** 최종본: 연구원님이 말씀하신 순서 그대로 네 단계. 넘길 때마다 화면 속 단추를 누르고, 오른쪽에 그 단계의 핵심이 보인다 */
function Final({ step }: SlideProps) {
  const at = Math.min(step, STAGES4.length - 1);
  return (
    <Body tight className="flex flex-col">
      <Title text="유속계도, *연구원님이 말씀하신 순서 그대로*" className="text-[3.8rem]" />
      <div className="mt-[1.8rem] grid min-h-0 flex-1 grid-cols-[72rem_1fr] items-start gap-[2.4rem]">
        <div>
          <Step on delay={0.2}>
            <Operate screens={STAGES4} at={at} />
          </Step>
          <p data-fine-print className="mt-[0.8rem] text-[1.25rem] font-semibold text-faint">
            실제 설치 파일 · 실제 자료 25-123456-01-1
          </p>
        </div>
        <div className="flex flex-col gap-[1rem]">
          <div className="flex flex-col gap-[0.1rem]">
            {STAGES4.map((s, i) => (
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
        <Title text="시연 ② *유속계*, 사진부터 서류까지" className="text-[4rem]" />
        <Reveal delay={0.4} className="mt-[1rem] text-[1.8rem] font-semibold text-sub">
          최종판 설치 파일 · 실제 자료 25-123456-01-1 · 33초
        </Reveal>
      </Body>
      <DemoStage src="videos/flow.mp4" poster="videos/flow.jpg" label="유속계 기능 소개 영상: 사진, 기기 정보, 풍동 CSV 자동 계산과 판정, 서류 네 개 만들기" />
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
    notes: '유속계는 홍남선 연구원님께서 12월 8일 요청서를 보내 주셨습니다. 실제 요청서입니다. 기기번호로 과거 기록을 불러오고, 접수번호를 넣고, 풍동 결과 파일을 폴더에 넣으면 계산 · 판정해서 성적서와 시험일지에 넣는 흐름입니다.\n(다음) 순서도는 기기 준비, 기기 찾기, 시험 열기, 확인 · 사진, 서류 만들기, 그리고 확인 후 잠그는 발행까지 여섯 단계였습니다. 고칠 때는 사유를 적고 2차 판을 만듭니다.',
    images: [asset('real/flow_request.jpg')],
    Component: Ask,
  },
  {
    id: 'flow-first',
    section: 'flow',
    title: '처음 만든 것',
    stage: 'first',
    steps: 2,
    notes: '처음엔 요청서 그대로 만들었습니다. 기기 준비, 기기 찾기, 시험 열기, 확인과 사진, 풍동 결과, 서류 만들기, 발행까지 일곱 단계이고, 접수번호를 넣어야 시험이 시작됐습니다.\n(다음) 사진은 두 번째 모니터에 띄운 촬영 창에서 찍었습니다.',
    images: ['ui/f02.jpg', 'ui/f09.jpg'].map(asset),
    Component: First,
  },
  {
    id: 'flow-turn',
    section: 'flow',
    title: '요구사항 반영',
    stage: 'fix',
    steps: 2,
    notes: '그런데 12월 11일 미팅 녹음을 다시 들어 보니, 연구원님께서 실제로 일하시는 순서는 요청서와 달랐습니다. 장비가 오면 설치하면서 증명서 사진과 전체 외관 사진부터 찍는다고 하셨습니다.\n(다음) 그래서 사진부터 시작하는 네 단계로 바꿨습니다. 사진, 기기 정보, 풍동 결과, 서류입니다. 그리고 들은 말대로 세 가지를 더 바꿨습니다. 하나의 프로그램이 시험 시작부터 다 하도록 노트북 한 대에 프로그램 하나로 합쳤고, 사진은 웹캠으로 프로그램 화면 안에서 바로 찍고, 성적서 · 시험일지 · rawdata 압축 · Claydox 엑셀 한 줄, 이 서류 네 개가 나오면 끝나게 했습니다. 요청서에 있던 발행 · 잠금과 사무 메뉴는 뺐습니다.',
    images: ['ui/fl_docs.jpg', 'ui/fl_photo.jpg'].map(asset),
    Component: Turn,
  },
  {
    id: 'flow-final',
    section: 'flow',
    title: '최종본',
    stage: 'done',
    steps: 4,
    notes: '그렇게 나온 유속계 프로그램입니다. 받은 실제 자료인 25-123456-01-1 연암공대 시험으로 진행한 실제 화면입니다. 첫째, 사진. 장비를 설치하면서 현장 점검표 여섯 칸을 웹캠으로 찍고, 리모컨 한 번에 다음 칸으로 넘어갑니다.\n(다음) 둘째, 기기 정보. 기기번호로 지난 기록을 불러오고, 접수번호와 직전 성적서 값만 손으로 넣습니다.\n(다음) 셋째, 풍동 결과. 풍동 PC에서 넘어온 CSV 6개가 폴더에 들어오면 저절로 계산해 허용 기준과 맞춰 봅니다. 이 시험은 반복성 0.1%, 직선성 0.4%, 설치방향 민감도 0.9%로 적합입니다.\n(다음) 넷째, 서류. 성적서, 시험일지, rawdata 압축, Claydox 엑셀 한 줄이 한 번에 만들어지고, 시험일지 계산은 연구원님 엑셀과 14칸 모두 같았습니다.',
    images: STAGES4.map((x) => asset(x.img)),
    Component: Final,
  },
  {
    id: 'flow-demo',
    section: 'flow',
    title: '시연',
    stage: 'done',
    steps: 1,
    notes: '유속계 기능 소개 영상입니다(저절로 화면 가득 커지고, 끝나면 돌아옵니다 · K로 멈춤 · 재생). 최종판 설치 파일에 받은 실제 자료 25-123456-01-1 연암공대 시험을 처음부터 넣어 찍은 화면입니다. 프로그램 화면 안 웹캠으로 소프트웨어 버전 칸을 찍으면 바로 그 칸에 들어가는 장면으로 시작합니다.\n접수번호와 기기번호를 넣고, 받은 서류에 적힌 값으로 기록부 칸을 채웁니다. 풍동 CSV 6개가 폴더에 들어오면 저절로 계산해 반복성 0.1%, 직선성 0.4%, 설치방향 민감도 0.9%로 적합입니다.\n서류 4개 만들기를 누르면 성적서, 시험일지, rawdata 압축, Claydox 엑셀 한 줄이 한 번에 만들어지고, 시험일지 계산은 연구원님 엑셀과 같습니다. 마지막으로 과거 데이터 조회에서 이 검사의 결과, 서류, 사진을 한 화면에서 봅니다.',
    Component: DemoSlide,
  },
];
