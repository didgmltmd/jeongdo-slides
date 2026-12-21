// "들은 말 → 우리가 잘못 생각한 것 → 그래서 이렇게" 를 하나씩 보여 주는 장(두 과제가 함께 쓴다).
// 항목마다 동작 둘: ① 들은 말 + 우리가 생각했던 것 ② 그 생각에 줄을 긋고, 바꾼 것을 실제 화면과 함께.

import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SlideProps } from '../deck/types';
import { EASE, Strike } from '../ui/motion';
import { Body, Heard, Shot, Title, type Mark } from './kit';

export interface LessonItem {
  /** 위 띠에 보일 짧은 이름 */
  tab: string;
  /** 미팅에서 들은 말(12/11 녹음 받아쓰기에서 옮김) */
  quote: ReactNode;
  /** 우리가 생각했던 것 */
  was: string;
  wasNote?: string;
  wasImg?: { src: string; alt: string; marks?: Mark[] };
  /** 그림 자리에 그림 대신 놓을 것(사진 묶음 · 세로 그림 등) */
  wasMedia?: ReactNode;
  /** 그래서 바꾼 것 */
  now: string;
  nowNote?: string;
  nowImg?: { src: string; alt: string; marks?: Mark[] };
  nowMedia?: ReactNode;
  /** 바꾼 것 아래에 더 보여 줄 것(움직이는 그림 등) */
  nowExtra?: ReactNode;
}

function Side({ tone, label, text, note, img, media, struck, extra }: { tone: 'was' | 'now'; label: string; text: string; note?: string; img?: LessonItem['wasImg']; media?: ReactNode; struck?: boolean; extra?: ReactNode }) {
  const now = tone === 'now';
  return (
    <div className={`flex h-[19.4rem] items-center gap-[2rem] rounded-[1.8rem] p-[1.5rem] ring-1 ${now ? 'bg-accent/12 ring-accent/55' : 'bg-surface ring-white/5'}`}>
      {media ? (
        <div className={`h-full shrink-0 transition-[filter,opacity] duration-500 ${struck ? 'opacity-45 grayscale' : ''}`}>{media}</div>
      ) : (
        img && <Shot src={img.src} alt={img.alt} marks={img.marks} className={`h-full shrink-0 !rounded-[0.9rem] transition-[filter,opacity] duration-500 ${struck ? 'opacity-45 grayscale' : ''}`} />
      )}
      <div className="min-w-0 flex-1 pr-[0.6rem]">
        <p className={`text-[1.5rem] font-extrabold ${now ? 'text-accent' : 'text-x'}`}>{label}</p>
        <p className={`mt-[0.7rem] leading-[1.3] font-extrabold tracking-[-0.02em] ${now ? 'text-[2.6rem]' : 'text-[2.3rem] text-sub'}`}>{now ? text : <Strike show={Boolean(struck)} delay={0.15}>{text}</Strike>}</p>
        {note && <p className="mt-[0.7rem] text-[1.55rem] leading-[1.4] font-semibold text-sub">{note}</p>}
        {extra && <div className="mt-[1rem]">{extra}</div>}
      </div>
    </div>
  );
}

export function Lessons({ step, title, items }: SlideProps & { title: string; items: LessonItem[] }) {
  const at = Math.min(Math.floor(step / 2), items.length - 1);
  const fixed = step % 2 === 1;
  const it = items[at];
  return (
    <Body tight className="flex flex-col">
      <div className="flex items-end justify-between gap-[3rem]">
        <Title text={title} className="text-[3.8rem]" />
        <div className="flex shrink-0 items-center gap-[0.3rem] rounded-full bg-surface p-[0.4rem] ring-1 ring-white/5">
          {items.map((x, i) => (
            <div key={x.tab} className="relative px-[1.3rem] py-[0.65rem]">
              {i === at && <motion.span layoutId={`lesson-${items[0].tab}`} className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 340, damping: 32 }} />}
              <span className={`relative text-[1.4rem] font-extrabold whitespace-nowrap ${i === at ? 'text-night' : i < at ? 'text-ink' : 'text-faint'}`}>{x.tab}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mt-[2.2rem] flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={at}
            className="absolute inset-0 grid grid-cols-[36rem_1fr] items-center gap-[3rem]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <Heard delay={0.15}>{it.quote}</Heard>
            <div className="flex flex-col gap-[1.6rem]">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE, delay: 0.55 }}>
                <Side tone="was" label="우리가 생각한 것" text={it.was} note={it.wasNote} img={it.wasImg} media={it.wasMedia} struck={fixed} />
              </motion.div>
              <div className="relative h-[19.4rem]">
                <AnimatePresence initial={false}>
                  {fixed ? (
                    <motion.div
                      key="now"
                      className="absolute inset-0"
                      initial={{ opacity: 0, y: 30, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.45 }}
                    >
                      <Side tone="now" label="그래서 이렇게" text={it.now} note={it.nowNote} img={it.nowImg} media={it.nowMedia} extra={it.nowExtra} />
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
          </motion.div>
        </AnimatePresence>
      </div>
    </Body>
  );
}
