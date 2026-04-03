# Haengbokdong Omega · 행복동 Ω

Why remake an old social world at all?

Because some software disappears before we finish understanding what it was really good at. The old `행복동` was not memorable because it was technically advanced. It was memorable because a small character, a shared place, and repeated conversation were enough to make people feel they belonged somewhere.

`Haengbokdong Omega` starts from that insight and asks a bigger question:

Can we evolve that warmth into a 3D living neighborhood where presence, growth, and human-AI co-evolution become visible?

이 프로젝트는 단순한 복원이 아닙니다.  
옛 `행복동`의 정서를 3D 공간 위에서 다시 살아 움직이게 만들고, 그 위에 **제4의 길**의 질문을 얹는 실험입니다.

> Author: **22B Labs · 제4의 길 (The 4th Path)**  
> GitHub: [`sinmb79`](https://github.com/sinmb79)

Meta description: 3D social neighborhood prototype that evolves Haengbokdong into a living world on top of Claw3D.  
Labels/Tags: `haengbokdong`, `claw3d`, `3d-community`, `character-growth`, `22b-labs`, `the-4th-path`

## 🌌 What This Is · 이 프로젝트는 무엇인가

**KR**

`Haengbokdong Omega`는 `Claw3D`를 기반으로 만든 3D 생활형 커뮤니티 프로토타입입니다.  
핵심은 전투가 아니라 **관계**, 대시보드가 아니라 **공간**, 기능 나열이 아니라 **머무름의 감각**입니다.

지금 이 저장소에는 두 층이 함께 있습니다.

- 기반 엔진: `Claw3D`의 3D 공간, 에이전트, 인터랙션 구조
- 새로운 방향: 행복동을 현대적으로 계승한 3D 마을 `행복동 Ω`

**EN**

`Haengbokdong Omega` is a 3D social-neighborhood prototype built on top of `Claw3D`.  
Its center is not combat but **relationship**, not dashboards but **space**, not feature count but the **feeling of staying somewhere**.

This repository currently contains two layers:

- the foundation: Claw3D’s 3D scene, agent, and interaction system
- the new direction: `Haengbokdong Omega`, a modern successor to the emotional logic of old Haengbokdong

## ✨ Why It Exists · 왜 존재해야 하는가

**KR**

옛 그래픽 채팅 서비스들은 흔히 “추억”으로만 소비됩니다.  
하지만 그 안에는 오늘 다시 꺼내볼 가치가 있는 구조가 있었습니다.

- 작은 캐릭터가 공간 안에 존재한다
- 누군가를 반복해서 마주친다
- 대화가 시스템보다 먼저 관계를 만든다
- 성장의 이유가 경쟁이 아니라 애착이 된다

이 프로젝트는 그 구조를 2D에 묶어두지 않고, 3D로 확장합니다.

- 거리감이 감정이 되고
- 동선이 서사가 되고
- 장소가 인터페이스가 되고
- 공동체가 세계를 바꾸는 주체가 됩니다

**EN**

Old graphic chat worlds are often remembered only as nostalgia.  
But they contained a structure worth revisiting today:

- a small character exists inside a place
- people encounter each other repeatedly
- conversation creates relationship before systems do
- growth is driven by attachment, not just competition

This project refuses to trap that structure in 2D.

- distance becomes emotional
- movement becomes narrative
- place becomes interface
- community becomes a force that reshapes the world

## 🧭 Current Experience · 현재 구현된 경험

**KR**

현재 가장 중요한 진입점은 아래입니다.

- `/haengbokdong`: 행복동 Ω 전용 3D 프로토타입
- `/office`: 원래 Claw3D 오피스 환경
- `/office/builder`: 오피스 레이아웃 편집기

`/haengbokdong`에서는 다음이 들어 있습니다.

- 3D 마을 중심 화면
- 여섯 명의 주민 캐릭터
- `archive / living / omega` 세 가지 진화 모드
- 주민별 레벨, bond, 태그, 서사, 모드별 대사
- 주민 선택 시 말풍선과 스포트라이트
- “왜 3D여야 하는가”를 설명하는 우측/좌측 정보 패널

**EN**

These are the main entry points right now:

- `/haengbokdong`: the dedicated Haengbokdong Omega 3D prototype
- `/office`: the original Claw3D office environment
- `/office/builder`: the office layout builder

Inside `/haengbokdong`, you currently get:

- a central 3D neighborhood scene
- six resident characters
- three evolution modes: `archive`, `living`, and `omega`
- per-resident level, bond, tags, thesis, and mode-specific dialogue
- speech bubble plus spotlight when a resident is selected
- left/right panels explaining why this should become a 3D experience

## 🏗️ Architecture Snapshot · 구조 한눈에 보기

**KR**

행복동 Ω 관련 핵심 파일은 아래에 모여 있습니다.

- `src/app/haengbokdong/page.tsx`
  프로젝트 전용 라우트 진입점
- `src/features/haengbokdong/HaengbokdongScreen.tsx`
  한영 병행 설명 UI와 월드 레이아웃
- `src/features/haengbokdong/HaengbokdongWorld3D.tsx`
  3D 마을, 주민 이동, 선택 연출
- `src/features/haengbokdong/data.ts`
  주민 데이터, 모드 정의, 성장 서사
- `docs/haengbokdong-remake.md`
  왜 이런 방향으로 만들었는지에 대한 설계 메모

기반 자산은 기존 Claw3D의 것을 재사용합니다.

- 3D agent renderer: `src/features/retro-office/objects/agents.tsx`
- spotlight effect: `src/features/retro-office/systems/sceneRuntime.tsx`

**EN**

The main Haengbokdong Omega files live here:

- `src/app/haengbokdong/page.tsx`
  dedicated project route
- `src/features/haengbokdong/HaengbokdongScreen.tsx`
  bilingual explanatory UI and page layout
- `src/features/haengbokdong/HaengbokdongWorld3D.tsx`
  3D neighborhood, resident movement, and selection effects
- `src/features/haengbokdong/data.ts`
  residents, modes, growth framing, and narrative data
- `docs/haengbokdong-remake.md`
  design note explaining the philosophical direction

The prototype reuses important parts of Claw3D:

- 3D agent renderer: `src/features/retro-office/objects/agents.tsx`
- spotlight effect: `src/features/retro-office/systems/sceneRuntime.tsx`

## 🚀 Quick Start · 빠르게 실행하기

먼저 말보다 실행이 낫습니다.  
Start it locally and walk the world.

```bash
git clone https://github.com/sinmb79/Haengbokdong-Claw3D.git
cd Haengbokdong-Claw3D
npm install
npm run dev
```

브라우저에서 엽니다.

```text
http://localhost:3000/haengbokdong
```

If you want the original Claw3D surface too:

```text
http://localhost:3000/office
```

## 🧪 Validation · 검증 상태

**KR**

현재 이 저장소에서 확인한 상태는 다음과 같습니다.

- `npm run typecheck`: 통과
- `npm run build`: 실패

하지만 이 빌드 실패는 행복동 Ω 화면 때문이 아니라, 기존 프로젝트의 외부 의존성 문제 때문입니다.

- Google Fonts TLS fetch issue in `src/app/layout.tsx`
- unresolved `openclaw` package usage in `src/lib/openclaw/voiceTranscription.ts`

즉, 새로 만든 행복동 3D 프로토타입은 타입 레벨에서는 정상 연결되어 있습니다.

**EN**

Current verification status:

- `npm run typecheck`: passed
- `npm run build`: failed

The production build failure is not caused by the new Haengbokdong Omega feature itself. It is currently blocked by pre-existing repository-wide issues:

- Google Fonts TLS fetch issue in `src/app/layout.tsx`
- unresolved `openclaw` package usage in `src/lib/openclaw/voiceTranscription.ts`

In other words, the new Haengbokdong Omega work is type-safe in the current codebase, but the upstream repo still has build blockers to resolve.

## 🛣️ Recommended Next Steps · 다음 단계 제안

**KR**

다음 단계는 이 순서가 좋습니다.

1. 원시적인 마을 프리미티브를 실제 아트 자산으로 교체
2. 주민별 memory, routine, friendship 시스템 추가
3. 플레이어 개입에 따라 마을 구조와 분위기가 변하는 이벤트 설계
4. 대화와 성장 루프를 실제 runtime/provider와 연결
5. 빌드 블로커를 정리해 배포 가능한 상태로 전환

**EN**

This is the strongest next sequence:

1. Replace primitive village geometry with authored modular assets
2. Add memory, routine, and friendship systems per resident
3. Let player actions reshape district layout and atmosphere
4. Connect dialogue and growth loops to a real runtime/provider
5. Resolve the repo-wide build blockers and move toward deployment

## 📚 Related Docs · 함께 보면 좋은 문서

- `docs/haengbokdong-remake.md`
- `VISION.md`
- `ARCHITECTURE.md`
- `TUTORIAL.md`
- `MULTI_AGENT_BETA.md`

## 🪞 Maker’s Note · 만드는 사람의 메모

**KR**

좋은 리메이크는 과거를 모사하지 않습니다.  
그 시절이 끝난 뒤에도 여전히 유효한 질문을 다시 현재형으로 번역합니다.

행복동 Ω는 “그때 그 감성”을 재현하려는 프로젝트가 아니라,  
**지금 우리가 어떤 디지털 공동체를 다시 만들고 싶은가**를 묻는 프로젝트입니다.

**EN**

A good remake does not imitate the past.  
It translates the still-living question inside that past into the present tense.

Haengbokdong Omega is not trying to replay a memory.  
It is trying to ask what kind of digital neighborhood we still want to build today.

Understanding should change the world.  
