import type { SlideDef } from '../deck/types';
import { CLOSING } from './closing';
import { FLOW } from './flow';
import { INTRO } from './intro';
import { OCR } from './ocr';
import { SAMPLE } from './sample';

/** 발표 순서: 여는 말 → 과제 1 시료채취 · 먼지 → 판독 연구 → 과제 2 유속계 → 마무리 */
export const SLIDES: SlideDef[] = [...INTRO, ...SAMPLE, ...OCR, ...FLOW, ...CLOSING];
