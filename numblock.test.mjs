// 실행: node numblock.test.mjs
import assert from "node:assert/strict";
import { onesSvg, tensSvg, hundredSvg, PLACES } from "./numblock.js";
const cubes = (s, p) => s.split(`fill="${p.color}"`).length - 1;
for (let n = 1; n <= 9; n++) {
  assert.equal(cubes(onesSvg(n), PLACES.ones), n);
  assert.equal(cubes(tensSvg(n), PLACES.tens), n * 10);
}
assert.equal(cubes(hundredSvg(), PLACES.hundreds), 100);
assert.equal(cubes(onesSvg(0), PLACES.ones), 1);   // 범위 밖은 1~9로
assert.equal(cubes(onesSvg(12), PLACES.ones), 9);
console.log("numblock ok");
import { tenFriendsSvg } from "./numblock.js";
assert.equal(cubes(tenFriendsSvg(7), PLACES.tens), 70);
assert.equal(tenFriendsSvg(7).split(">10<").length - 1, 7);   // 7명 각자 10 이름표
