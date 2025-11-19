// 한국 시간(KST, UTC+9) 기준으로 오늘 날짜를 YYYY-MM-DD 형식으로 반환
export const getKoreanDateString = () => {
  const now = new Date();

  // 한국 시간으로 변환 (UTC+9)
  const koreanTime = new Date(now.getTime() + (9 * 60 * 60 * 1000));

  // YYYY-MM-DD 형식으로 반환
  const year = koreanTime.getUTCFullYear();
  const month = String(koreanTime.getUTCMonth() + 1).padStart(2, '0');
  const day = String(koreanTime.getUTCDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

