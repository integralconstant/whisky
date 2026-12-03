import { createWhiskyGroup } from "./whisky-catalog-helpers.ts";

const oldParticular20 = "https://www.douglaslaing.com/products/old-particular-laphroaig-20-years-old";
const trinidad10 = "https://www.douglaslaing.com/products/old-particular-laphroaig-10yo-trinidad-rum-finish";
const seaDragon18 = "https://www.douglaslaing.com/products/xop-laphroaig-18-years-old-1";

export const laphroaigDouglasLaingWhiskies = createWhiskyGroup(
  { brand: "Laphroaig", category: "싱글 몰트", country: "스코틀랜드", region: "아일라", source: oldParticular20 },
  [
    ["laphroaig-dl-op-2016-10-trinidad-20857", "더글러스 랭 올드 파티큘러 라프로익 2016 10년 트리니다드 럼 피니시", "Douglas Laing Old Particular Laphroaig 2016 10 Year Old Trinidad Rum Finish Cask DL20857 700ml", 48.4, 10,
      ["피트", "스모키", "열대과일", "흑설탕", "캐러멜", "오크"],
      "더글러스 랭의 파라다이스 인 스모크 컬렉션입니다. 2016년 증류 원액을 트리니다드 럼 캐스크에서 마무리해 2026년 병입했으며, 실물 라벨에서 10년 숙성과 301병 한정을 확인했습니다. 향미는 병 라벨과 병입사 설명을 요약했습니다.",
      "약품을 연상시키는 피트와 그을린 열대 과일 향이 겹칩니다.",
      "당밀과 구운 파인애플에 짙은 설탕 풍미와 향신료가 더해집니다.",
      "소금을 더한 캐러멜과 오크 뒤로 연기가 남습니다.", trinidad10],
    ["laphroaig-dl-xop-18-sea-dragon", "더글러스 랭 XOP 라프로익 18년 시 드래곤 에디션", "Douglas Laing XOP Laphroaig 18 Year Old Sea Dragon Edition 700ml", 48, 18,
      ["피트", "스모키", "바다·소금", "오크"],
      "더글러스 랭이 리필 버트에서 18년 숙성된 라프로익을 천연 캐스크 스트렝스 48%로 48병 병입한 XOP 시 드래곤 에디션입니다. 향미는 병입사의 안내에 따릅니다.",
      "약품을 연상시키는 짙은 연기와 바다를 떠올리게 하는 향.",
      "강한 바닷내음에 불에 그을린 오크 풍미가 겹칩니다.",
      "오크와 재를 연상시키는 풍미가 남습니다.", seaDragon18],
    ["laphroaig-dl-op-2006-20-chairmans-choice", "더글러스 랭 올드 파티큘러 라프로익 2006 20년 체어맨스 초이스", "Douglas Laing Old Particular Laphroaig 2006 20 Year Old Chairman's Choice 700ml", 48.4, 20,
      ["피트", "스모키", "바다·소금", "몰트"],
      "프레드 랭이 고른 체어맨스 초이스 병입입니다. 2006년 증류 원액을 리필 혹스헤드에서 숙성해 2026년에 420병 병입했습니다. 향미는 병입사 안내를 요약했습니다.",
      "약품을 닮은 연기와 짭짤한 바닷바람에 짙은 피트 향이 겹칩니다.",
      "보리 사탕의 단맛에 그을음과 타르를 연상시키는 풍미가 섞입니다.",
      "잔잔한 약품 향과 연기가 남습니다.", oldParticular20],
  ],
).map((item) => (
  item.id === "laphroaig-dl-xop-18-sea-dragon" ? { ...item, caskStrength: true } : item
));
