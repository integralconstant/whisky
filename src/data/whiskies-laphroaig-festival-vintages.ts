import { createWhiskyGroup } from "./whisky-catalog-helpers.ts";

const feis2005 = "https://www.thegrandwhiskyauction.com/lot-241711/laphroaig-13-year-old-1992-single-cask-feis-ile-2005/";
const feis2006 = "https://whisky.auction/auctions/lot/136838/laphroaig-1994-john-campbell";
const feis2007 = "https://whisky.auction/auctions/lot/66204/laphroaig-1989-17-year-old";
const mcgregor = "https://www.scotchwhiskyauctions.com/auctions/209-the-161st-auction/777086-laphroaig-2005-18-year-old-single-cask-73-for-james-retirement/";
const windy = "https://www.prestigewhiskyauction.com/lot-190444/laphroaig-13-year-old-single-cask-59-windys-retirement";

const verifiedCaskStrength = new Set([
  "laphroaig-13-feis-ile-2005-228",
  "laphroaig-12-feis-ile-2006-john-campbell",
  "laphroaig-17-feis-ile-2007",
]);

export const laphroaigFestivalVintages = createWhiskyGroup(
  { brand: "Laphroaig", category: "싱글 몰트", country: "스코틀랜드", region: "아일라", source: feis2005 },
  [
    ["laphroaig-11-feis-ile-2003", "라프로익 11년 페스 일레 2003", "Laphroaig 11 Year Old Feis Ile 2003 700ml", 40, 11,
      ["피트"],
      "2003년 아일라 몰트 축제를 위한 11년 숙성 증류소 병입입니다. 실물 사진과 경매 기록에서 축제명, 숙성 연수, 40%·700ml를 대조했습니다. 경매 기록에 414병이 기재되어 있습니다.",
      "이 병입의 향에 대한 공개 시음 기록을 확인 중입니다.",
      "이 병입의 맛에 대한 공개 시음 기록을 확인 중입니다.",
      "이 병입의 여운에 대한 공개 시음 기록을 확인 중입니다.",
      "https://whiskyauctioneer.com/whisky-lot/61/laphroaig-11-year-old-islay-whisky-festival-2003"],
    ["laphroaig-13-feis-ile-2005-228", "라프로익 13년 1992 페스 일레 2005 캐스크 228", "Laphroaig 13 Year Old 1992 Feis Ile 2005 Cask 228 700ml", 58.5, 13,
      ["오크"],
      "1992년 1월에 채운 아메리칸 오크 버번 배럴 228에서 13년을 숙성했습니다. 2005년 아일라 몰트 축제에서 58.5% 캐스크 스트렝스로 170병을 선보였습니다.",
      "이 병입의 향에 대한 공개 시음 기록을 확인 중입니다.",
      "이 병입의 맛에 대한 공개 시음 기록을 확인 중입니다.",
      "이 병입의 여운에 대한 공개 시음 기록을 확인 중입니다.", feis2005],
    ["laphroaig-12-feis-ile-2006-john-campbell", "라프로익 12년 1994 페스 일레 2006 존 캠벨", "Laphroaig 12 Year Old 1994 Feis Ile 2006 John Campbell 700ml", 56, 12,
      ["꽃", "바다·소금", "스모키", "사과", "피트"],
      "존 캠벨이 1994년 견습생 시절 버번 캐스크를 채우고 2006년 증류소 매니저가 된 뒤 직접 병입했습니다. 아일라 몰트 축제를 위해 56% 캐스크 스트렝스로 600병을 선보였습니다. 향미는 Whiskyfun의 해당 병입 시음에 따릅니다.",
      "은방울꽃과 풀, 바닷바람과 조개 향 뒤에 이끼와 고사리 향이 느껴집니다.",
      "짙은 연기 사이로 사과즙, 제비꽃 사탕, 감초와 약품을 연상시키는 풍미가 올라옵니다.",
      "피트와 풋사과, 감초의 여운이 길게 남습니다.", feis2006],
    ["laphroaig-17-feis-ile-2007", "라프로익 17년 1989 페스 일레 2007", "Laphroaig 17 Year Old 1989 Feis Ile 2007 700ml", 50.3, 17,
      ["피트", "스모키", "시트러스", "바다·소금", "바닐라", "크리미"],
      "1989년 12월에 증류한 위스키로 17년을 숙성했습니다. 2007년 아일라 몰트 축제와 프렌즈 라운지 개장을 기념해 50.3% 캐스크 스트렝스로 병입했습니다. 향미는 Angus MacRaild의 해당 병입 시음에 따릅니다.",
      "타르와 바닷바람, 레몬 껍질, 자몽, 얼그레이 향이 겹칩니다.",
      "연기를 머금은 바닐라의 부드러운 단맛에 소나무 수액, 바닷물과 피트 향이 어우러집니다.",
      "나무 잔불, 요오드, 짭짤한 감초와 해조류 향이 길게 이어집니다.", feis2007],
    ["laphroaig-18-feis-ile-2023-mcgregor-073", "라프로익 18년 2005 페스 일레 2023 제임스 맥그리거 캐스크 073", "Laphroaig 18 Year Old 2005 Feis Ile 2023 James McGregor Cask 073 700ml", 54.5, 18,
      ["피트", "스모키", "바닐라", "캐러멜", "계피", "사과", "바다·소금", "초콜릿", "커피"],
      "웨어하우스에서 오랫동안 일한 제임스 맥그리거가 은퇴를 기념해 고른 캐스크 073입니다. 퍼스트필 버번 캐스크에서 8년, 아몬티야도 셰리 캐스크에서 10년을 숙성했습니다. 2023년 아일라 몰트 축제를 위해 339병을 병입했습니다. 향미는 해당 병입을 구입한 시음자의 기록을 요약했습니다.",
      "바닐라와 캐러멜, 계피를 뿌린 사과에 은은한 연기와 가죽 향이 더해집니다.",
      "요오드와 바다 소금에 감귤, 캐러멜, 담배와 흙을 닮은 피트가 이어집니다.",
      "설탕에 절인 오렌지 껍질과 다크 초콜릿, 블랙커피 뒤로 옅은 연기가 남습니다.", mcgregor],
    ["laphroaig-windy-retirement-2010-59", "라프로익 2010 윈디 은퇴 기념 싱글 캐스크 59", "Laphroaig 2010 Windy's Retirement Single Cask 59 700ml", 54.5, null,
      ["오크", "바다·소금", "시트러스", "계피", "정향", "바닐라"],
      "윌리엄 캠벨의 은퇴를 기념한 증류소 한정 병입입니다. 2010년 증류한 원액을 버번 배럴과 안쪽을 그을린 새 프렌치 오크 캐스크에서 숙성한 뒤 2023년 4월 16일에 299병을 병입했습니다. 향미는 Whiskybase의 해당 캐스크 시음을 요약했습니다.",
      "계피와 아니스, 바다 소금, 만다린과 망고에 새 오크와 육두구 향이 겹칩니다.",
      "나무와 바닐라, 약품을 연상시키는 향에 바닷내음과 정향이 이어집니다.",
      "아니스와 오크, 오렌지 껍질과 정향의 여운이 남습니다.", windy],
  ],
).map((item) => ({
  ...item,
  ...(verifiedCaskStrength.has(item.id) ? { caskStrength: true } : {}),
}));
