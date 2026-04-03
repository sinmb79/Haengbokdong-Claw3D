import {
  createDefaultAgentAvatarProfile,
  type AgentAvatarProfile,
} from "@/lib/avatars/profile";
import type { RenderAgent } from "@/features/retro-office/core/types";

export type HaengbokdongMode = "archive" | "living" | "omega";

export type VillageWaypoint = {
  x: number;
  y: number;
  lingerMs?: number;
  label: string;
  state?: RenderAgent["state"];
};

export type HaengbokdongResident = {
  id: string;
  name: string;
  subtitle: string;
  level: number;
  bond: number;
  color: string;
  item: string;
  tags: string[];
  thesis: string;
  venueByMode: Record<HaengbokdongMode, string>;
  quoteByMode: Record<HaengbokdongMode, string>;
  routeByMode: Record<HaengbokdongMode, VillageWaypoint[]>;
  avatarProfile: AgentAvatarProfile;
};

export type HaengbokdongModeMeta = {
  id: HaengbokdongMode;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  background: string;
  panel: string;
  line: string;
  accent: string;
  ambientLight: string;
  directionalLight: string;
  fog: string;
};

const withAvatar = (
  seed: string,
  patch: Partial<AgentAvatarProfile>,
): AgentAvatarProfile => {
  const base = createDefaultAgentAvatarProfile(seed);
  return {
    ...base,
    ...patch,
    body: {
      ...base.body,
      ...(patch.body ?? {}),
    },
    hair: {
      ...base.hair,
      ...(patch.hair ?? {}),
    },
    clothing: {
      ...base.clothing,
      ...(patch.clothing ?? {}),
    },
    accessories: {
      ...base.accessories,
      ...(patch.accessories ?? {}),
    },
  };
};

export const HAENGBOKDONG_MODES: HaengbokdongModeMeta[] = [
  {
    id: "archive",
    label: "아카이브",
    eyebrow: "기억을 보존하되 형식을 복제하지는 않는 상태",
    headline: "추억의 결을 남기고, 공간은 더 넓게 펼칩니다.",
    description:
      "2D 채팅방의 친밀함을 출발점으로 삼되, 캐릭터가 실제 장소를 점유하고 관계를 드러내는 입체적 생활권으로 옮긴 모드입니다.",
    background:
      "radial-gradient(circle at top, rgba(255,226,178,0.28), transparent 38%), linear-gradient(135deg, #130c0f 0%, #24171d 48%, #110a0f 100%)",
    panel: "rgba(24, 14, 20, 0.86)",
    line: "rgba(255, 205, 148, 0.28)",
    accent: "#ffb86b",
    ambientLight: "#f7d9b0",
    directionalLight: "#ffd291",
    fog: "#130c10",
  },
  {
    id: "living",
    label: "생활권",
    eyebrow: "사람이 스쳐 지나가며 관계가 발생하는 상태",
    headline: "행복동은 게임보다 먼저, 살아 있는 마을이어야 합니다.",
    description:
      "주민이 광장과 카페, 온실과 작업실을 오가며 자연스럽게 만나는 모드입니다. 레벨업은 숫자만이 아니라 관계의 밀도로 측정됩니다.",
    background:
      "radial-gradient(circle at top, rgba(132,231,187,0.2), transparent 40%), linear-gradient(135deg, #07151c 0%, #0f2830 52%, #071319 100%)",
    panel: "rgba(10, 26, 32, 0.84)",
    line: "rgba(123, 234, 196, 0.24)",
    accent: "#7bf0c2",
    ambientLight: "#b3fff0",
    directionalLight: "#8de7d0",
    fog: "#07151b",
  },
  {
    id: "omega",
    label: "오메가",
    eyebrow: "관계가 곧 학습이 되고, 학습이 세계를 바꾸는 상태",
    headline: "행복동이 진화한다면, 다음 목적지는 생활형 3D 코에볼루션입니다.",
    description:
      "캐릭터가 단순히 머무는 존재가 아니라, 서로의 문맥을 배우고 도시의 구조 자체를 바꾸는 존재로 이동하는 모드입니다.",
    background:
      "radial-gradient(circle at top, rgba(130,191,255,0.22), transparent 34%), linear-gradient(145deg, #050916 0%, #09152a 42%, #081120 100%)",
    panel: "rgba(7, 14, 29, 0.84)",
    line: "rgba(132, 179, 255, 0.26)",
    accent: "#8fc1ff",
    ambientLight: "#c7dcff",
    directionalLight: "#a9bcff",
    fog: "#050916",
  },
];

const plazaLoop: VillageWaypoint[] = [
  { x: 880, y: 900, label: "중앙 광장", lingerMs: 1800 },
  { x: 1030, y: 910, label: "분수대 앞", lingerMs: 2200, state: "dancing" },
  { x: 970, y: 760, label: "별빛 카페", lingerMs: 1500 },
  { x: 760, y: 820, label: "기억의 골목", lingerMs: 1400 },
];

const pondLoop: VillageWaypoint[] = [
  { x: 550, y: 1120, label: "호수 산책로", lingerMs: 1700 },
  { x: 760, y: 1280, label: "달못", lingerMs: 2400 },
  { x: 910, y: 1130, label: "수변 벤치", lingerMs: 1200 },
  { x: 760, y: 980, label: "광장 귀환로", lingerMs: 900 },
];

const observatoryLoop: VillageWaypoint[] = [
  { x: 1260, y: 760, label: "공방 입구", lingerMs: 1600 },
  { x: 1410, y: 890, label: "제4의 길 공방", lingerMs: 2200, state: "working_out" },
  { x: 1440, y: 1100, label: "오메가 전망대", lingerMs: 2600 },
  { x: 1210, y: 1130, label: "온실 회랑", lingerMs: 1200 },
];

const archiveHomes: Record<string, VillageWaypoint[]> = {
  haru: [
    { x: 360, y: 780, label: "추억의 집", lingerMs: 1600 },
    { x: 560, y: 820, label: "마을 입구", lingerMs: 1200 },
    { x: 700, y: 930, label: "중앙 광장", lingerMs: 1400 },
  ],
  nari: [
    { x: 300, y: 1050, label: "도서 다락", lingerMs: 1500 },
    { x: 510, y: 1070, label: "달못 산책로", lingerMs: 1400 },
    { x: 710, y: 980, label: "수변 벤치", lingerMs: 1300 },
  ],
  dambi: [
    { x: 1140, y: 700, label: "별빛 카페", lingerMs: 1800 },
    { x: 980, y: 790, label: "광장 남측", lingerMs: 1200 },
    { x: 830, y: 900, label: "광장 중앙", lingerMs: 1400 },
  ],
  moro: [
    { x: 1320, y: 1180, label: "온실 입구", lingerMs: 1800 },
    { x: 1160, y: 1060, label: "온실 회랑", lingerMs: 1400 },
    { x: 970, y: 950, label: "광장 남쪽", lingerMs: 1300 },
  ],
  bori: [
    { x: 560, y: 1320, label: "달못 언덕", lingerMs: 1700 },
    { x: 740, y: 1180, label: "수변 벤치", lingerMs: 1300 },
    { x: 900, y: 1010, label: "중앙 광장", lingerMs: 1200 },
  ],
  noa: [
    { x: 1440, y: 830, label: "공방 입구", lingerMs: 1500 },
    { x: 1370, y: 1010, label: "오메가 전망대", lingerMs: 2100 },
    { x: 1180, y: 980, label: "광장 동측", lingerMs: 1100 },
  ],
};

export const HAENGBOKDONG_RESIDENTS: HaengbokdongResident[] = [
  {
    id: "haru",
    name: "하루",
    subtitle: "동네 기록자",
    level: 24,
    bond: 82,
    color: "#f2b36d",
    item: "postcards",
    tags: ["대화", "기억", "큐레이션"],
    thesis: "행복동의 핵심은 시스템이 아니라, 누군가를 매일 다시 만나고 싶게 만드는 온도입니다.",
    venueByMode: {
      archive: "추억의 집과 광장 사이",
      living: "중앙 광장 진행자",
      omega: "관계 기록 아카이브",
    },
    quoteByMode: {
      archive: "예전엔 방에 들어갔다면, 지금은 동네를 산책하며 이야기를 꺼내요.",
      living: "광장은 채팅창보다 느리지만, 그래서 더 오래 남아요.",
      omega: "기억이 쌓이면 도시가 바뀌고, 도시가 바뀌면 우리도 달라지죠.",
    },
    routeByMode: {
      archive: archiveHomes.haru,
      living: plazaLoop,
      omega: [
        { x: 820, y: 880, label: "관계 지도실", lingerMs: 1600, state: "working_out" },
        { x: 1040, y: 910, label: "오메가 광장", lingerMs: 2200, state: "dancing" },
        { x: 1220, y: 1040, label: "공진화 게시판", lingerMs: 1500 },
        { x: 940, y: 1140, label: "기억 온실", lingerMs: 1200 },
      ],
    },
    avatarProfile: withAvatar("haru", {
      hair: { style: "parted", color: "#6b4f3a" },
      clothing: {
        topStyle: "jacket",
        topColor: "#f59e0b",
        bottomStyle: "cuffed",
        bottomColor: "#475569",
        shoesColor: "#7c4a2d",
      },
      accessories: { glasses: true, hatStyle: "none", headset: false, backpack: true },
    }),
  },
  {
    id: "nari",
    name: "나리",
    subtitle: "감정 번역가",
    level: 19,
    bond: 76,
    color: "#8bc6ff",
    item: "poems",
    tags: ["정서", "관찰", "서사"],
    thesis: "사람이 말하지 않은 것까지 읽어내는 인터페이스가 있어야 공동체가 깊어집니다.",
    venueByMode: {
      archive: "달못과 도서 다락",
      living: "수변 벤치",
      omega: "정서-문맥 번역실",
    },
    quoteByMode: {
      archive: "예전 캐릭터는 귀여웠지만, 이제는 표정과 거리감까지 이야기의 일부예요.",
      living: "가까이 앉아 있는 것만으로도 대화는 이미 시작된 거예요.",
      omega: "AI가 정답을 주는 대신, 서로를 더 잘 이해하게 만드는 편이 맞아요.",
    },
    routeByMode: {
      archive: archiveHomes.nari,
      living: pondLoop,
      omega: [
        { x: 620, y: 1180, label: "정서 정원", lingerMs: 1800 },
        { x: 860, y: 1200, label: "반향 수면", lingerMs: 2200 },
        { x: 1060, y: 1100, label: "문맥 회랑", lingerMs: 1300 },
        { x: 940, y: 930, label: "광장 귀환", lingerMs: 900 },
      ],
    },
    avatarProfile: withAvatar("nari", {
      hair: { style: "bun", color: "#3e2723" },
      clothing: {
        topStyle: "hoodie",
        topColor: "#7090ff",
        bottomStyle: "pants",
        bottomColor: "#64748b",
        shoesColor: "#1e3a8a",
      },
      accessories: { glasses: false, hatStyle: "none", headset: true, backpack: false },
    }),
  },
  {
    id: "dambi",
    name: "단비",
    subtitle: "광장 DJ",
    level: 17,
    bond: 64,
    color: "#5de0a5",
    item: "beats",
    tags: ["리듬", "이벤트", "분위기"],
    thesis: "행복동이 다시 살아나려면, 기능보다 먼저 분위기가 사람을 머물게 해야 합니다.",
    venueByMode: {
      archive: "별빛 카페",
      living: "중앙 광장 분수대",
      omega: "주파수 광장",
    },
    quoteByMode: {
      archive: "그 시절엔 배경음이 상상 속에 있었죠. 지금은 공간 전체가 리듬이 돼요.",
      living: "사람은 이유로 들어오지만, 분위기 때문에 남아요.",
      omega: "음악이 아니라 동기화를 틀고 있어요. 서로 다른 속도를 맞추는 비트요.",
    },
    routeByMode: {
      archive: archiveHomes.dambi,
      living: [
        { x: 1020, y: 760, label: "별빛 카페", lingerMs: 1600 },
        { x: 1080, y: 920, label: "분수대 앞", lingerMs: 2200, state: "dancing" },
        { x: 930, y: 980, label: "광장 중앙", lingerMs: 1300, state: "dancing" },
        { x: 830, y: 850, label: "남측 길목", lingerMs: 900 },
      ],
      omega: [
        { x: 1180, y: 860, label: "주파수 광장", lingerMs: 2400, state: "dancing" },
        { x: 1280, y: 980, label: "빛의 터널", lingerMs: 1500 },
        { x: 1090, y: 1110, label: "공명 정원", lingerMs: 1200 },
        { x: 960, y: 960, label: "오메가 광장", lingerMs: 900 },
      ],
    },
    avatarProfile: withAvatar("dambi", {
      hair: { style: "spiky", color: "#0891b2" },
      clothing: {
        topStyle: "tee",
        topColor: "#34d399",
        bottomStyle: "shorts",
        bottomColor: "#2d3748",
        shoesColor: "#1a1a1a",
      },
      accessories: { glasses: false, hatStyle: "cap", headset: false, backpack: false },
    }),
  },
  {
    id: "moro",
    name: "모로",
    subtitle: "온실 설계사",
    level: 28,
    bond: 88,
    color: "#9ae86f",
    item: "seeds",
    tags: ["성장", "제작", "보살핌"],
    thesis: "레벨업은 사냥의 보상이 아니라 돌봄의 축적이어도 됩니다.",
    venueByMode: {
      archive: "온실 입구",
      living: "기억 온실",
      omega: "성장 시뮬레이션 베이",
    },
    quoteByMode: {
      archive: "예전엔 캐릭터가 자랐다면, 이제는 마을도 같이 자라야 해요.",
      living: "누군가와 오래 이야기하면 식물도 빨리 크는 것 같지 않나요.",
      omega: "캐릭터의 레벨은 곧 도시가 배운 정도여야 해요.",
    },
    routeByMode: {
      archive: archiveHomes.moro,
      living: observatoryLoop,
      omega: [
        { x: 1280, y: 1180, label: "성장 온실", lingerMs: 2200, state: "working_out" },
        { x: 1440, y: 1160, label: "씨앗 실험대", lingerMs: 1800, state: "working_out" },
        { x: 1280, y: 980, label: "공방 회랑", lingerMs: 1200 },
        { x: 1080, y: 960, label: "도시 환류로", lingerMs: 900 },
      ],
    },
    avatarProfile: withAvatar("moro", {
      hair: { style: "short", color: "#6b4f3a" },
      clothing: {
        topStyle: "jacket",
        topColor: "#34d399",
        bottomStyle: "pants",
        bottomColor: "#475569",
        shoesColor: "#7c4a2d",
      },
      accessories: { glasses: false, hatStyle: "beanie", headset: false, backpack: true },
    }),
  },
  {
    id: "bori",
    name: "보리",
    subtitle: "느린 산책자",
    level: 13,
    bond: 71,
    color: "#ffcf7c",
    item: "tea",
    tags: ["휴식", "산책", "관계 회복"],
    thesis: "항상 빨라지는 것만이 발전은 아닙니다. 느리게 머무를 공간이 공동체를 지탱합니다.",
    venueByMode: {
      archive: "달못 언덕",
      living: "수변 벤치",
      omega: "회복 루프 정원",
    },
    quoteByMode: {
      archive: "옛날 행복동이 좋았던 건, 꼭 뭘 하지 않아도 같이 있을 수 있었기 때문이에요.",
      living: "아무 일도 안 일어나는 공간이 있어야 진짜 마을 같아요.",
      omega: "회복도 시스템의 일부로 넣어야 지속됩니다.",
    },
    routeByMode: {
      archive: archiveHomes.bori,
      living: pondLoop,
      omega: [
        { x: 640, y: 1340, label: "회복 루프 정원", lingerMs: 2400 },
        { x: 840, y: 1260, label: "달못 산책로", lingerMs: 1700 },
        { x: 960, y: 1080, label: "광장 남쪽", lingerMs: 1200 },
        { x: 780, y: 980, label: "느린 회랑", lingerMs: 1000 },
      ],
    },
    avatarProfile: withAvatar("bori", {
      hair: { style: "parted", color: "#d6b56c" },
      clothing: {
        topStyle: "hoodie",
        topColor: "#f59e0b",
        bottomStyle: "cuffed",
        bottomColor: "#64748b",
        shoesColor: "#7c4a2d",
      },
      accessories: { glasses: true, hatStyle: "none", headset: false, backpack: false },
    }),
  },
  {
    id: "noa",
    name: "노아",
    subtitle: "공진화 건축가",
    level: 31,
    bond: 91,
    color: "#c2a6ff",
    item: "schemas",
    tags: ["설계", "시스템", "공진화"],
    thesis: "행복동의 다음 버전은 채팅 서비스가 아니라, 인간과 AI가 함께 살아보는 실험 도시여야 합니다.",
    venueByMode: {
      archive: "공방 입구",
      living: "제4의 길 공방",
      omega: "오메가 전망대",
    },
    quoteByMode: {
      archive: "복원은 시작일 뿐이죠. 질문은 언제나 다음에 뭘 더 가능하게 하느냐예요.",
      living: "관계가 공간을 바꾸고, 공간이 다시 관계를 깊게 만드는 구조를 만들고 싶어요.",
      omega: "P4는 슬로건이 아니라 도시 설계 원리예요. 이해가 쌓이면 세계가 다르게 조직됩니다.",
    },
    routeByMode: {
      archive: archiveHomes.noa,
      living: observatoryLoop,
      omega: [
        { x: 1450, y: 1100, label: "오메가 전망대", lingerMs: 2600, state: "working_out" },
        { x: 1340, y: 960, label: "제4의 길 공방", lingerMs: 1800, state: "working_out" },
        { x: 1160, y: 930, label: "도시 인터페이스 데크", lingerMs: 1300 },
        { x: 980, y: 960, label: "광장 귀환", lingerMs: 1000 },
      ],
    },
    avatarProfile: withAvatar("noa", {
      hair: { style: "short", color: "#151515" },
      clothing: {
        topStyle: "jacket",
        topColor: "#8b5cf6",
        bottomStyle: "pants",
        bottomColor: "#2d3748",
        shoesColor: "#1a1a1a",
      },
      accessories: { glasses: true, hatStyle: "none", headset: true, backpack: true },
    }),
  },
];

export const HAENGBOKDONG_TAGS = [
  "3D-community",
  "character-growth",
  "social-presence",
  "22B-Labs",
  "The-4th-Path",
];

export const HAENGBOKDONG_PILLARS = [
  {
    title: "Presence First",
    body: "채팅 로그가 아니라 거리감, 동선, 머무름으로 관계를 먼저 읽게 만듭니다.",
  },
  {
    title: "Growth As Care",
    body: "레벨은 전투 보상이 아니라 돌봄과 상호작용의 축적으로 재정의합니다.",
  },
  {
    title: "World Learns Too",
    body: "캐릭터만 성장하는 것이 아니라 마을의 구조와 분위기도 함께 변합니다.",
  },
];

export const createInitialVillageAgents = (): RenderAgent[] =>
  HAENGBOKDONG_RESIDENTS.map((resident, index) => {
    const start = resident.routeByMode.omega[0] ?? resident.routeByMode.living[0];
    return {
      id: resident.id,
      name: resident.name,
      subtitle: resident.subtitle,
      status: index % 3 === 0 ? "working" : "idle",
      color: resident.color,
      item: resident.item,
      avatarProfile: resident.avatarProfile,
      x: start?.x ?? 900,
      y: start?.y ?? 900,
      targetX: start?.x ?? 900,
      targetY: start?.y ?? 900,
      path: [],
      facing: 0,
      frame: index * 8,
      walkSpeed: 1,
      phaseOffset: index * 0.7,
      state: "standing",
    };
  });
