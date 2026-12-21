// 발표 정보와 파일 주소.

export const CONFIG = {
  title: '정도현장',
  event: '2026 캡스톤디자인',
  org: '한국산업기술시험원 정도검사',
  school: '연암공과대학교',
} as const;

/** public 아래 파일 주소(배포 경로가 바뀌어도 맞게) */
export function pub(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

/** public/assets 아래 그림 주소 */
export function asset(path: string): string {
  return pub(`assets/${path}`);
}
