import type { SectionId, Stage } from './types';

export interface SectionMeta {
  /** 전체 보기·발표자 창에 쓰는 짧은 이름 */
  label: string;
  /** 머리글 꼬리표 글자 */
  badge: string;
  /** 로드맵 위 이름과 그 아래 설명 */
  node?: string;
  sub?: string;
  /** 요청하신 연구원 */
  who?: string;
  accent: string;
}

export const SECTIONS: Record<SectionId, SectionMeta> = {
  intro: { label: '여는 말', badge: '정도현장', accent: '#6fb4ec' },
  sample: { label: '시료채취 · 먼지', badge: '과제 1 · 시료채취 · 먼지', node: '과제 1', sub: '시료채취 · 먼지', who: '한인규 연구원님', accent: '#ff9a3d' },
  ocr: { label: '판독 연구', badge: '과제 1 · 판독 연구', node: '판독 연구', sub: '틀리지 않는 OCR', accent: '#3dd68c' },
  flow: { label: '유속계', badge: '과제 2 · 유속계', node: '과제 2', sub: '유속계', who: '홍남선 연구원님', accent: '#4cc3ff' },
  closing: { label: '마무리', badge: '마무리', accent: '#6fb4ec' },
};

/** 로드맵 순서 */
export const ROAD: SectionId[] = ['sample', 'ocr', 'flow'];

export const STAGES: { id: Stage; label: string }[] = [
  { id: 'ask', label: '요청' },
  { id: 'first', label: '처음 만든 것' },
  { id: 'fix', label: '요구사항 반영' },
  { id: 'done', label: '최종본' },
];
