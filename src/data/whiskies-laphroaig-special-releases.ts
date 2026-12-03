import { createWhiskyGroup } from "./whisky-catalog-helpers.ts";

const kirschPx = "https://kirschwhisky.de/laphroaig-1st-fill-px-sherry-single-cask-156-50th-anniversary-kirsch-import-124136";
const kirschBourbon = "https://www.homeofmalts.com/29594/laphroaig-bourbon-single-cask-611542-50th-anniversary-kirsch-import";
const oloroso11 = "https://www.totalwine.com/spirits/scotch/laphroaig-11-year-oloroso-sherry-cask-single-malt-scotch-whisky/p/2126286897";
const cairdeas30 = "https://whisky.auction/auctions/lot/94973/laphroaig-cairdeas-30-year-old";
const cairdeas15 = "https://www.australianwhiskyauctions.com.au/lot-401185/laphroaig-cairdeas-15-year-old";
const paris20 = "https://hedonism.co.uk/products/laphroaig-20-year-old-double-cask-paris-duty-free-c-2010";
const heathrow21 = "https://live.whisky-onlineauctions.com/pages/product-history-page?mproduct=laphroaig-21-year-old-heathrow-t5-opening-2008&mproductId=6920011579556";

const verifiedCaskStrength = new Set([
  "laphroaig-kirsch-50th-px-156",
  "laphroaig-kirsch-50th-bourbon-611542",
  "laphroaig-21-heathrow-terminal-5-2008",
]);

export const laphroaigSpecialReleases = createWhiskyGroup(
  {
    brand: "Laphroaig",
    category: "싱글 몰트",
    country: "스코틀랜드",
    region: "아일라",
    source: kirschPx,
  },
  [
    [
      "laphroaig-kirsch-50th-px-156",
      "라프로익 키르쉬 임포트 50주년 PX 셰리 싱글 캐스크 156",
      "Laphroaig Kirsch Import 50th Anniversary First Fill PX Sherry Single Cask 156 700ml",
      57.1,
      null,
      ["피트", "셰리", "초콜릿", "건과일", "오크", "드라이"],
      "키르쉬 임포트 50주년을 기념해 2026년 12월에 공개한 증류소 병입입니다. 퍼스트 필 페드로 히메네스 셰리 캐스크 156에서 236병을 캐스크 스트렝스로 병입했습니다. 향미는 수입사의 제품 노트를 요약했습니다.",
      "선명한 피트 연기에 다크 초콜릿과 잘 익은 건포도의 짙은 단향이 겹칩니다.",
      "피트와 쌉싸름한 감초, 오크 사이로 농축된 건포도의 단맛이 이어집니다.",
      "약품을 연상시키는 피트 향과 드라이한 오크 향신료가 오래 남습니다.",
      kirschPx,
    ],
    [
      "laphroaig-kirsch-50th-bourbon-611542",
      "라프로익 키르쉬 임포트 50주년 버번 싱글 캐스크 611542",
      "Laphroaig Kirsch Import 50th Anniversary Bourbon Single Cask 611542 700ml",
      58.2,
      null,
      ["피트", "스모키", "바다·소금", "바닐라", "오크", "드라이"],
      "키르쉬 임포트 50주년을 위한 증류소 병입입니다. 버번을 담았던 캐스크 611542에서 전 기간 숙성한 뒤 234병을 캐스크 스트렝스로 병입했습니다. 향미는 Home of Malts의 해당 제품 노트를 요약했습니다.",
      "피트 연기와 해조류에 버번 캐스크에서 비롯된 은은한 단향이 더해집니다.",
      "약품을 연상시키는 향과 향신료, 바닐라, 드라이한 나무 풍미가 짙습니다.",
      "은은한 단맛과 소금기가 연기와 함께 오래 이어집니다.",
      kirschBourbon,
    ],
    [
      "laphroaig-11-oloroso-sherry-700",
      "라프로익 11년 올로로소 셰리 캐스크 피니시 700ml",
      "Laphroaig 11 Year Old Oloroso Sherry Cask Finish Limited Edition 700ml",
      51.5,
      11,
      ["피트", "스모키", "셰리", "건과일", "바닐라", "후추", "바다·소금", "오일리"],
      "아메리칸 화이트 오크 버번 배럴에서 숙성한 뒤 올로로소 셰리 캐스크로 마무리한 11년 한정판입니다. 실물 라벨에 700ml·51.5%가 표시되어 있으며, 향미는 해당 도수의 시음 기록을 요약했습니다.",
      "모닥불과 요오드를 떠올리는 피트 향에 건포도, 자두, 무화과, 옅은 바닐라와 백후추가 겹칩니다.",
      "기름진 질감에 짭짤한 연기, 건포도와 자두의 단맛이 묵직하게 이어집니다.",
      "달콤한 피트 연기와 은은한 소금기가 여운에 제법 오래 남습니다.",
      oloroso11,
    ],
    [
      "laphroaig-cairdeas-2008-30",
      "라프로익 카디어스 2008 30년",
      "Laphroaig Cairdeas 2008 30 Year Old 700ml",
      43,
      30,
      ["피트", "셰리", "오크", "시트러스", "견과류", "바닐라", "드라이"],
      "셰리 캐스크 숙성 원액 60%와 버번 캐스크 숙성 원액 40%를 사용한 30년 카디어스입니다. 버번 캐스크에서 원액을 한데 숙성해 마무리했으며 2008년 1,536병을 병입했습니다. 향미는 Whiskyfun의 해당 병입 시음을 요약했습니다.",
      "새로 켠 오크와 진저에일 향 뒤로 피트, 조개껍질, 베르가못, 아몬드와 바닐라가 드러납니다.",
      "우러난 홍차와 포도씨를 떠올리게 하는 오크의 탄닌이 느껴집니다.",
      "오크의 떫은맛을 동반한 드라이한 풍미가 길게 남습니다.",
      cairdeas30,
    ],
    [
      "laphroaig-cairdeas-2017-15",
      "라프로익 카디어스 2017 15년",
      "Laphroaig Cairdeas 2017 15 Year Old 700ml",
      43,
      15,
      ["피트", "스모키", "과일", "민트", "캐러멜", "바다·소금", "오크", "후추"],
      "Friends of Laphroaig를 위해 2017년 출시한 15년 숙성 카디어스입니다. 퍼스트 필 버번 배럴에서 전 기간 숙성했으며 실물 라벨에 700ml·43%가 표시되어 있습니다.",
      "잘 익은 과일과 캐러멜의 단향에 은은한 약품 계열의 연기, 민트와 바닷바람이 곁들여집니다.",
      "후추의 매운맛을 시작으로 단맛과 잿내를 닮은 연기, 드라이한 오크와 옅은 바닐라가 이어집니다.",
      "오크 향신료가 따뜻하게 오래 이어집니다.",
      cairdeas15,
    ],
    [
      "laphroaig-20-double-cask-paris-2010",
      "라프로익 20년 더블 캐스크 파리 면세점 2010",
      "Laphroaig 20 Year Old Double Cask Paris Duty Free 2010 700ml",
      46.6,
      20,
      ["피트", "스모키", "오크", "시트러스", "바다·소금", "사과"],
      "버번 혹스헤드에서 18년, 쿼터 캐스크에서 2년 숙성한 20년 한정판입니다. 존 캠벨과 필리프 라뉘스가 선별해 2010년 파리 면세점에 750병을 출시했습니다. 향미는 Whiskyfun의 해당 병입 시음을 요약했습니다.",
      "쌉쌀한 나무와 레몬즙에 훈제 생선과 바다의 소금기가 이어집니다.",
      "올리브 절임물, 멸치, 훈제 생선의 풍미에 사과 사이다와 굴을 떠올리게 하는 바닷내음이 겹칩니다.",
      "바닷물 같은 짠맛이 선명하고 길게 남습니다.",
      paris20,
    ],
    [
      "laphroaig-21-heathrow-terminal-5-2008",
      "라프로익 21년 캐스크 스트렝스 히스로 터미널 5 2008",
      "Laphroaig 21 Year Old Cask Strength Heathrow Terminal 5 2008 700ml",
      53.4,
      21,
      ["피트", "바다·소금", "열대과일", "민트", "토피", "가죽", "정향", "후추", "오크"],
      "런던 히스로 공항 터미널 5의 2008년 개장을 기념해 아홉 캐스크에서 선별한 21년 숙성 위스키입니다. 53.4% 캐스크 스트렝스로 750병을 병입했습니다. 향미는 Whiskyfun의 해당 병입 시음을 요약했습니다.",
      "모과와 패션프루트, 신선한 민트에서 해조류와 바닷바람, 은은한 토피로 이어집니다.",
      "피트와 가죽, 정향과 후추에 소금기, 쌉쌀한 오렌지, 만다린과 망고가 어우러집니다.",
      "풍미가 한층 부드러워지며 은은한 오크와 함께 길게 이어집니다.",
      heathrow21,
    ],
  ],
).map((item) => ({
  ...item,
  ...(verifiedCaskStrength.has(item.id) ? { caskStrength: true } : {}),
}));
