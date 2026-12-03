import { createWhiskyGroup } from "./whisky-catalog-helpers.ts";

export const laphroaigHistoricalVintages = createWhiskyGroup(
  {
    brand: "Laphroaig",
    category: "싱글 몰트",
    country: "스코틀랜드",
    region: "아일라",
    source: "https://www.laphroaig.com/whiskies",
  },
  [
    [
      "laphroaig-vintage-1976-750",
      "라프로익 빈티지 1976 750ml",
      "Laphroaig Vintage 1976 750ml",
      43,
      null,
      ["피트", "스모키", "바다·소금", "시트러스", "열대과일", "배", "꿀", "허브"],
      "1976년에 증류한 라프로익 공식 빈티지로, 5,400병을 선보였습니다. 실물 라벨에서 1976 빈티지와 43%·750ml를 확인했습니다. 향미는 WhiskyNotes의 시음 기록을 요약했습니다.",
      "해조류와 민트 향을 따라 은은한 피트 연기, 분홍 자몽과 패션프루트가 올라옵니다.",
      "재와 그을음 사이로 자몽과 풋망고, 배의 단맛이 느껴지고, 허브와 헤더 꿀이 뒤따릅니다.",
      "은근히 쌉쌀한 허브, 달콤한 과일과 그을음이 길게 남습니다.",
      "https://whisky.auction/auctions/lot/219776/laphroaig-1976",
    ],
    [
      "laphroaig-vintage-1977-750",
      "라프로익 빈티지 1977 750ml",
      "Laphroaig Vintage 1977 750ml",
      43,
      null,
      ["피트", "스모키", "사과", "견과류", "커피", "후추", "시트러스", "허브"],
      "1977년에 증류하고 1995년 봄에 병입한 라프로익 공식 빈티지입니다. 실물 라벨에 증류 연도와 병입 시기, 43%·750ml가 표기돼 있습니다. 향미는 Old and Rare Whisky의 제품 노트를 요약했습니다.",
      "은은한 연기와 약품을 연상시키는 향에 붉은 사과, 호두와 올리브의 짭짤한 향이 겹칩니다.",
      "묵직한 질감과 은은한 단맛에 커피·후추·감초가 이어지고 흙내음 나는 피트, 멘톨과 생강이 더해집니다.",
      "올리브와 감초 뿌리, 레몬 껍질의 여운에 은근한 허브 풍미가 남습니다.",
      "https://www.thewhiskyexchange.com/p/3404/laphroaig-1977-bot1995",
    ],
    [
      "laphroaig-27-1981-sherry",
      "라프로익 1981 27년 올로로소 셰리 캐스크 700ml",
      "Laphroaig 1981 27 Year Old Oloroso Sherry Cask 700ml",
      56.6,
      27,
      ["피트", "셰리", "스모키", "열대과일", "시트러스", "베리", "초콜릿", "바닐라", "가죽"],
      "1981년에 증류한 원액을 담은 올로로소 셰리 캐스크 다섯 개를 골라 2008년에 56.6% 캐스크 스트렝스로 병입한 700ml·736병 한정판입니다. 향미는 라 메종 뒤 위스키의 제품 노트를 요약했습니다.",
      "블러드 오렌지와 오일리한 피트에 망고, 패션프루트, 살구가 겹치고 가죽과 소금기가 뒤따릅니다.",
      "코코아와 오렌지 껍질, 복숭아에 짙은 연기와 피트가 어우러지고 바닐라와 다크 초콜릿이 느껴집니다.",
      "구스베리와 블러드 오렌지, 라즈베리·야생 딸기에 감초가 더해져 길게 이어집니다.",
      "https://www.whisky.fr/en/laphroaig-27-year-old-1981-1.html",
    ],
    [
      "laphroaig-capsule-40-2025",
      "라프로익 캡슐 40년 2025 1.5L",
      "Laphroaig Capsule 40 Year Old 2025 1.5L",
      46.5,
      40,
      ["스모키", "핵과일", "사과", "꿀", "시트러스", "열대과일", "베리", "후추"],
      "1980년과 1981년에 증류한 원액을 올로로소 셰리로 시즈닝한 혹스헤드와 버번을 담았던 아메리칸 오크 혹스헤드에서 숙성한 뒤, 오크통에서 함께 숙성한 40년 위스키입니다. 46.5%·1.5L 매그넘 한 병이 2025년 디스틸러스 원 오브 원 자선 경매에 출품됐습니다. 향미는 산토리의 공식 시음 노트를 요약했습니다.",
      "복숭아와 구운 사과, 마누카 꿀에 그을린 오렌지 껍질과 파인애플, 은은한 바닐라가 어우러집니다.",
      "풍성한 단맛에 꽃을 연상시키는 향신료 풍미와 아니스, 블랙커런트·크랜베리, 오렌지 마멀레이드가 이어집니다.",
      "부드러운 단맛과 가벼운 후추 뒤로 랍상소우총 차 같은 스모크가 길게 남습니다.",
      "https://www.suntoryglobalspirits.com/news/laphroaigr-capsule-sells-record-breaking-ps125000-distillers-one-one-auction",
    ],
  ],
).map((item) =>
  item.id === "laphroaig-27-1981-sherry"
    ? { ...item, caskStrength: true }
    : item,
);
