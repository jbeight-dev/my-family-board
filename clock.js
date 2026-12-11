// 레트로 픽셀 시계: 서울 시간 계산·테마·읽기 문장 (화면과 무관한 순수 로직)
const FMT = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "numeric", day: "numeric",
  weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" });
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// 기기 시계(UTC 기준 순간)를 서울 벽시계로. 기기 시간 자체가 틀리면 그만큼 틀림.
export function seoul(d = new Date()) {
  const p = {};
  for (const x of FMT.formatToParts(d)) p[x.type] = x.value;
  return { y: +p.year, mo: +p.month, d: +p.day, dow: WD.indexOf(p.weekday), h: +p.hour % 24, mi: +p.minute };
}

export const THEMES = {
  morning: { name: "아침", msg: "좋은 아침!" },
  day:     { name: "낮",   msg: "즐거운 하루!" },
  evening: { name: "저녁", msg: "오늘도 수고했어!" },
  night:   { name: "밤",   msg: "편안한 밤 보내!" }
};
export function themeOf(h) {
  return h >= 6 && h < 11 ? "morning" : h >= 11 && h < 17 ? "day" : h >= 17 && h < 20 ? "evening" : "night";
}

export const hhmm = (h, m) => String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");

// 08:30 → "오전 8시 30분", 00:00 → "오전 12시", 12:00 → "오후 12시"
export function readKo(h, m) {
  return (h < 12 ? "오전 " : "오후 ") + (h % 12 || 12) + "시" + (m ? " " + m + "분" : "");
}

// 12시 방향 0°, 시계 방향. 시침은 분에 따라 조금씩 이동
export function handDeg(h, m) {
  return { h: (h % 12) * 30 + m / 2, m: m * 6 };
}

// 오늘 남은 시간 지정 일정 중 가장 가까운 것 (지금 시각 nowMin = 시*60+분). 없으면 null
export function nextEvent(list, day, nowMin) {
  let best = null, bm = 0;
  for (const e of list) {
    if (e.d !== day || !/^\d\d:\d\d$/.test(e.time || "")) continue;
    const m = +e.time.slice(0, 2) * 60 + +e.time.slice(3);
    if (m >= nowMin && (!best || m < bm)) { best = e; bm = m; }
  }
  return best && { e: best, left: bm - nowMin };
}

// 일정 시간 입력: 오전/오후 + 시(1~12) + 분(빈칸=0) → "HH:MM". 숫자가 틀리면 null
export function to24(ap, h, m) {
  h = String(h).trim(); m = String(m == null ? "" : m).trim() || "0";
  if (!/^\d{1,2}$/.test(h) || !/^\d{1,2}$/.test(m) || +h < 1 || +h > 12 || +m > 59) return null;
  return hhmm(+h % 12 + (ap === "pm" ? 12 : 0), +m);
}
