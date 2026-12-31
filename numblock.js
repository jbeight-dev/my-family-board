// 자릿값 블록 친구 그림 (화면·저장소와 무관한 순수 로직)
// 낱개 블록 크기는 모두 같음 → 일(초록 1칸), 십(파랑 10칸 막대), 백(빨강 10×10 판)을 크기로 비교
export const PLACES = {
  ones:     { name: "일이", color: "#5BC46A", side: "#3E9A4C" },
  tens:     { name: "십이", color: "#FFD23F", side: "#D9A400", crown: true },
  hundreds: { name: "백이", color: "#F26B5B", side: "#C4473A" }
};
const INK = "#1A1A1A", S = 10, GOLD = "#F5A623", GEM = "#E53935";

// cols×rows 블록 몸통 + 얼굴(맨 위 가운데) + 팔 + 발 + 머리 위 숫자 (+ p.crown이면 머리에 왕관)
function body(cols, rows, p, label) {
  const k = p.crown ? 8 : 0, W = cols * S, w = W + 20, h = rows * S + 20 + k, x0 = 10, y0 = 15 + k;
  let r = "";
  for (let c = 0; c < cols; c++) for (let i = 0; i < rows; i++) {
    const x = x0 + c * S, y = y0 + i * S;
    r += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${p.color}" stroke="${INK}" stroke-width=".6"/>` +
         `<rect x="${x + 1}" y="${y + 7}" width="${S - 2}" height="2" fill="${p.side}"/>`;
  }
  // 굵은 바깥 테두리: 한 덩어리 캐릭터로 보이게
  r += `<rect x="${x0}" y="${y0}" width="${W}" height="${rows * S}" fill="none" stroke="${INK}" stroke-width="1.4"/>`;
  const fx = x0 + W / 2 - 5;               // 얼굴 = 가운데 위 블록
  r += `<rect x="${fx + 2}" y="${y0 + 2}" width="2" height="3" fill="${INK}"/><rect x="${fx + 6}" y="${y0 + 2}" width="2" height="3" fill="${INK}"/>` +
       `<path d="M${fx + 3} ${y0 + 6.5}h4" stroke="${INK}"/>` +
       `<path d="M${x0} ${y0 + 5}h-4v-3M${x0 + W} ${y0 + 5}h4v-3" fill="none" stroke="${INK}"/>` +
       `<rect x="${x0 + 1}" y="${h - 5}" width="3" height="2" fill="${INK}"/><rect x="${x0 + W - 4}" y="${h - 5}" width="3" height="2" fill="${INK}"/>` +
       `<text x="${w / 2}" y="11" text-anchor="middle" font-size="9" font-weight="700" fill="${INK}">${label}</text>`;
  if (k) {                                 // 왕관: 뾰족 3개 + 가운데 빨간 보석, 얼굴 블록 위
    const cx = x0 + W / 2;
    r += `<path d="M${cx - 5} ${y0}v-6l2.5 3 2.5-4 2.5 4 2.5-3v6z" fill="${GOLD}" stroke="${INK}" stroke-width=".6"/>` +
         `<rect x="${cx - 1}" y="${y0 - 3}" width="2" height="2" fill="${GEM}"/>`;
  }
  return { r, w, h };
}
const wrap = ({ r, w, h }, aria) => `<svg viewBox="0 0 ${w} ${h}" width="${w * 3}" shape-rendering="crispEdges" role="img" aria-label="${aria}">${r}</svg>`;

const clamp = (n) => Math.max(1, Math.min(9, n | 0));
export const onesSvg = (n) => wrap(body(1, clamp(n), PLACES.ones, clamp(n)), `일의 자리 블록 ${clamp(n)}개`);
export const tensSvg = (n) => wrap(body(clamp(n), 10, PLACES.tens, clamp(n) * 10), `십 막대 ${clamp(n)}개`);
export const hundredSvg = () => wrap(body(10, 10, PLACES.hundreds, 100), "백 판 1개");
// 10 친구 n명이 따로 나란히 (각자 얼굴) → "10이 7개 = 70"을 세어 보게
export function tenFriendsSvg(n) {
  n = clamp(n);
  const one = body(1, 10, PLACES.tens, 10), step = one.w - 4;
  const r = Array.from({ length: n }, (_, i) => `<g transform="translate(${i * step} 0)">${one.r}</g>`).join("");
  return wrap({ r, w: step * (n - 1) + one.w, h: one.h }, `10 친구 ${n}명`);
}
