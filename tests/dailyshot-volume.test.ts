import { test } from "node:test";
import assert from "node:assert/strict";
import { catalogVolumeMatches, sellerAgeAndAbvMatch } from "../scripts/dailyshot-matching.mjs";

test("explicit catalog bottle volumes cannot inherit another market size's price", () => {
  assert.equal(catalogVolumeMatches({ name: "라프로익 로어 750ml", englishName: "Laphroaig Lore 750ml" }, 700), false);
  assert.equal(catalogVolumeMatches({ name: "라프로익 로어 750ml", englishName: "Laphroaig Lore 750ml" }, 750), true);
  assert.equal(catalogVolumeMatches({ name: "쿼터 캐스크 1L", englishName: "Quarter Cask 100cl" }, 1000), true);
  assert.equal(catalogVolumeMatches({ name: "쿼터 캐스크 1L", englishName: "Quarter Cask 100cl" }, 700), false);
  assert.equal(catalogVolumeMatches({ name: "로어 750ml", englishName: "Lore 700ml" }, 750), false);
  assert.equal(catalogVolumeMatches({ name: "로어", englishName: "Lore" }, 700), true);
});

test("a seller explicitly offering a different age or strength is excluded from an exact product's prices", () => {
  const octave = { age: 13, abv: 54.4 };
  const name = "던컨 테일러 옥타브 라프로익 2011 13년";
  assert.ok(sellerAgeAndAbvMatch(octave, { name }));
  assert.ok(sellerAgeAndAbvMatch(octave, { name, name_tag: "13yo 54.4%" }));
  assert.ok(!sellerAgeAndAbvMatch(octave, { name, name_tag: "저희재고는 14년,2011" }));
  assert.ok(!sellerAgeAndAbvMatch(octave, { name, name_tag: "53.9도" }));
});
