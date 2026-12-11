// 실행: node pet.test.mjs
import assert from "node:assert/strict";
import { stageOf, shownStage, toNext, stagePct, applyXp, hatch } from "./pet.js";

assert.equal(stageOf(0), 0); assert.equal(stageOf(49), 0);
assert.equal(stageOf(50), 1); assert.equal(stageOf(199), 1);
assert.equal(stageOf(200), 2); assert.equal(stageOf(499), 2);
assert.equal(stageOf(500), 3); assert.equal(stageOf(999), 3);
assert.equal(stageOf(1000), 4); assert.equal(stageOf(9999), 4);

let p = { totalXp: 40, highestUnlockedStage: 0 };
p = applyXp(p, true);                       // 50 → 아기 펫
assert.deepEqual(p, { totalXp: 50, highestUnlockedStage: 1 });
p = applyXp(p, false);                      // 해제 → 40, 단계는 유지
assert.deepEqual(p, { totalXp: 40, highestUnlockedStage: 1 });
assert.equal(shownStage(p), 1);
assert.equal(toNext(p), 160);               // 200 - 40
assert.equal(applyXp({ totalXp: 0 }, false).totalXp, 0);   // 음수 금지
assert.equal(toNext({ totalXp: 700, highestUnlockedStage: 3 }), 300);
assert.equal(toNext({ totalXp: 1200, highestUnlockedStage: 4 }), null);
assert.equal(stagePct({ totalXp: 125, highestUnlockedStage: 1 }), 50);

// 알 낳기: 전설만 가능, 도감에 남고 새 알은 base부터 다시
assert.equal(hatch({ totalXp: 990, highestUnlockedStage: 3 }), null);
const leg = { totalXp: 1230, highestUnlockedStage: 4, petId: "rabbit", petName: "토토" };
const h = hatch(leg, 7);
assert.deepEqual(h, { base: 1230, highestUnlockedStage: 0, dex: [{ k: "rabbit", n: "토토", at: 7 }], petName: "" });
const egg = { ...leg, ...h };
assert.equal(shownStage(egg), 0); assert.equal(toNext(egg), 50); assert.equal(stagePct(egg), 0);
assert.deepEqual(applyXp(egg, true), { totalXp: 1240, highestUnlockedStage: 0 });
assert.equal(shownStage({ ...egg, totalXp: 1280 }), 1);                 // 새 펫 50 XP → 아기
assert.equal(applyXp(egg, false).highestUnlockedStage, 0);               // 알 낳은 뒤 해제해도 음수 단계 없음
assert.equal(hatch({ ...egg, totalXp: 2230, highestUnlockedStage: 4 }, 8).dex.length, 2);
console.log("pet.test OK");
