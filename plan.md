
## 프로젝트명

**숭실사이버대학교 연합MT 안내 랜딩페이지 제작 프로젝트**

---

## 프로젝트 목표

업로드한 일정표, 장기자랑 순서표, 학과모임 장소표, 지도 이미지, 행사 정보 문서를 바탕으로
**숭실사이버대학교 연합MT 안내용 반응형 랜딩페이지**를 제작한다.

이 랜딩페이지의 목적은 두 가지입니다.

1. **행사 분위기를 예쁘게 전달하는 홍보형 역할**
2. **참가자가 필요한 정보를 즉시 찾는 실사용 안내형 역할**

즉, 단순 포스터 페이지가 아니라
**“보기 좋고, 찾기 쉽고, 바로 공유 가능한 행사 안내 랜딩페이지”**가 목표입니다.

---

## 핵심 사용자 시나리오

사용자는 주로 아래 상황에서 페이지를 열게 됩니다.

* 출발 전에 행사 정보를 다시 확인할 때
* 안산역에서 셔틀 정보를 확인할 때
* 행사 도착 후 일정과 장소를 확인할 때
* 학과모임 장소를 찾을 때
* 2일차 일정과 폐회 전 동선을 확인할 때
* 문의처를 확인할 때

따라서 이 랜딩페이지는 **모바일에서 빠르게 핵심 정보를 찾을 수 있도록** 설계해야 합니다.

---

## 핵심 반영 정보

아래 내용은 반드시 반영합니다.

### 행사 기본 정보

* 행사명: **숭실사이버대학교 연합MT**
* 슬로건: **로그 out, 설렘 on**
* 집결장소: **안산 중소벤처기업연수원**
* 셔틀안내: **안산역 17:00~18:20 집중 운행**
* 준비물: **편안한 복장, 세면도구, 설레는 마음!**
* 유의사항: **안전한 행사를 위해 진행 요원의 안내를 꼭 따라주세요.**
* 문의: **제23기 총학생회 (02.828.5530)**

---

## 정보구조(IA) 개선안

### 1. 헤더

구성:

* 좌측: 숭실사이버대학교 로고
* 우측: 메뉴 또는 모바일 햄버거
* CTA 버튼: `일정 보기`, `셔틀 안내`

헤더는 sticky 처리하여 스크롤 중에도 빠른 이동이 가능하도록 합니다.

---

### 2. Hero 섹션

구성:

* 숭실사이버대학교 로고
* 메인 타이틀: `숭실사이버대학교 연합MT`
* 서브카피: `로그 out, 설렘 on`
* 핵심 문구: `안산 중소벤처기업연수원에서 함께하는 설렘 가득한 연합MT`
* CTA 버튼:

  * `셔틀 바로보기`
  * `전체 일정 보기`

히어로에는 감성적인 배경 비주얼을 사용하되,
텍스트 가독성을 최우선으로 합니다.

---

### 3. 한눈에 보기(핵심 정보 카드)

상단에서 바로 보여야 하는 핵심 카드 섹션입니다.

카드 예시:

* **집결장소** / 안산 중소벤처기업연수원
* **셔틀안내** / 안산역 17:00~18:20 집중 운행
* **준비물** / 편안한 복장, 세면도구, 설레는 마음
* **유의사항** / 진행 요원 안내 필수
* **문의** / 제23기 총학생회 02.828.5530

이 섹션은 사용성 측면에서 매우 중요합니다.

---

### 4. 셔틀 안내 섹션

구성:

* 출발 위치
* 운행 시간
* 이용 안내
* 강조 배너: `안산역 17:00~18:20 집중 운행`

필요하면 지도/아이콘형 카드로 구성합니다.

---

### 5. 1일차 상세 일정

업로드한 일정표 기반으로 **카드형 타임라인 UI** 구성.

예:

* 17:30~18:30 저녁식사
* 18:30~19:00 휴식 및 정리 시간
* 19:00~19:15 오프닝 공연(패션쇼)
* 19:15~19:20 개회 및 국민의례
* 19:20~19:30 개회기도 및 내·외빈 소개
* 19:30~19:40 인사말
* 19:40~20:20 축하공연
* 20:20~21:20 화합의 밤 - 장기자랑
* 21:20~21:40 시상식
* 21:40~23:00 학과모임

---

### 6. 장기자랑 순서

표를 보기 좋게 카드형 라인업으로 변환합니다.

각 카드:

* 순서
* 학과
* 팀명/참가자
* 곡명
* 특별게스트 배지(해당 시)

이 섹션은 랜딩페이지의 재미 요소이므로 분위기 있게 연출합니다.

---

### 7. 학과모임 장소

구성:

* 학부별 카드
* 장소 강조
* 원본 맵 이미지 보조 노출
* “어디로 가야 하는지”를 쉽게 찾도록 설계

가능하면 아래 2단 구성:

* 상단: 장소 카드 리스트
* 하단: 지도 이미지

---

### 8. 2일차 상세 일정

카드형 타임라인으로 구성.

예:

* 07:30~08:30 아침식사
* 08:30~09:00 휴식 및 정리
* 09:00~09:30 비보잉 공연
* 09:30~11:00 명랑운동회
* 11:00~11:30 폐회식

추가 강조:

* 방키 반납 안내
* 집합 장소 재안내

---

### 9. 준비물 & 유의사항 섹션

별도 섹션으로 분리하는 것이 좋습니다.

#### 준비물

* 편안한 복장
* 세면도구
* 설레는 마음!

#### 유의사항

* 진행 요원 안내 준수
* 안전 수칙 준수
* 시간 엄수
* 개인 소지품 관리

---

### 10. FAQ

예상 질문:

* 어디로 가면 되나요?
* 셔틀은 어디서 타나요?
* 준비물은 무엇인가요?
* 학과모임 장소는 어디인가요?
* 문의는 어디로 하면 되나요?

---

### 11. 푸터

구성:

* 숭실사이버대학교 로고
* 행사명
* 문의처
* 저작/안내 문구
* GitHub/Vercel 배포용 메타 정보와 어울리게 단정하게 마감

---

# 3) 디자인 및 브랜딩 가이드

## 톤앤매너

키워드:

* 따뜻함
* 청춘
* 캠퍼스 감성
* 깔끔함
* 안내성
* 신뢰감

---

## 컬러 가이드

로고를 기준으로 아래 톤을 권장합니다.

* **Primary:** 로고의 청록/블루 계열
* **Secondary:** 밝은 하늘색
* **Background:** 따뜻한 아이보리 또는 밝은 회색
* **Text:** 진한 차콜/블랙
* **Accent:** 코랄 또는 주황 소량 사용 가능

---

## 폰트 방향

* 한글: Pretendard 또는 SUIT
* 제목: 굵고 선명하게
* 본문: 가독성 중심
* 강조 숫자/시간: 시각적으로 크게

---

## 로고 사용 가이드

첨부한 **숭실사이버대학교 로고 이미지**를 아래 용도로 사용합니다.

### 사용 위치

* 헤더 좌측
* Hero 상단 또는 좌상단
* 푸터
* OG 이미지
* favicon용 변형 버전(별도 제작 가능)

### 사용 원칙

* 원본 비율 유지
* 왜곡 금지
* 배경과 충분한 대비 확보
* 너무 작은 크기로 사용하지 않기
* 검은 배경/밝은 배경 각각에 맞게 버전 조정 가능

### 파일 관리

* `/public/brand/sscu-logo.png` 등으로 저장
* 필요 시 투명 배경 버전 제작

---

# 4) 이미지 생성 포함 제작 범위

대표님 요청대로, 랜딩페이지 구현뿐 아니라 **필요한 이미지 자산 제작**까지 범위에 포함합니다.

## 생성이 필요한 이미지 목록

### A. Hero 배경 이미지

목적:

* 첫 화면 분위기 형성

방향:

* 청춘, 설렘, 캠퍼스, MT 분위기
* 너무 복잡하지 않은 일러스트 또는 소프트 그래픽
* 텍스트 가독성 방해 금지

---

### B. 핵심 정보 카드용 아이콘 세트

필요 아이콘 예시:

* 장소
* 셔틀
* 준비물
* 주의사항
* 문의
* 일정
* 지도
* 숙소

스타일:

* 통일된 라인 아이콘 또는 둥근 아이콘

---

### C. 섹션 장식 일러스트

예:

* 셔틀 안내 섹션 장식
* 일정 섹션 장식
* 학과모임 장소 섹션 장식
* 행사 분위기를 살리는 소형 일러스트

---

### D. OG 이미지

용도:

* 카카오톡/문자/웹 공유 썸네일

포함 요소:

* 숭실사이버대학교 로고
* 행사명
* 슬로건
* 행사 장소 또는 일정 핵심 정보

---

### E. 선택 이미지

* 모바일 목업 이미지
* 이벤트 카드 썸네일
* 배경 패턴
* 로고 기반 favicon/app icon

---

# 5) 추천 기술 스택

* **Next.js (App Router)**
* **TypeScript**
* **Tailwind CSS**
* **shadcn/ui**
* **Framer Motion**
* **Lucide Icons**
* 필요 시:

  * `next-seo` 또는 metadata API
  * `clsx`
  * `tailwind-merge`

---

# 6) 파일 구조 개선안

```bash
sscu-union-mt-landing/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  └─ sitemap.ts
├─ components/
│  ├─ layout/
│  │  ├─ header.tsx
│  │  ├─ footer.tsx
│  │  └─ quick-nav.tsx
│  ├─ sections/
│  │  ├─ hero.tsx
│  │  ├─ highlights.tsx
│  │  ├─ shuttle-info.tsx
│  │  ├─ schedule-day1.tsx
│  │  ├─ talent-show.tsx
│  │  ├─ meeting-locations.tsx
│  │  ├─ schedule-day2.tsx
│  │  ├─ checklist.tsx
│  │  ├─ faq.tsx
│  │  └─ contact.tsx
│  └─ ui/
├─ data/
│  ├─ event-meta.ts
│  ├─ highlights.ts
│  ├─ shuttle.ts
│  ├─ schedule-day1.ts
│  ├─ schedule-day2.ts
│  ├─ talent-show.ts
│  ├─ meeting-locations.ts
│  └─ faq.ts
├─ public/
│  ├─ brand/
│  │  └─ sscu-logo.png
│  ├─ images/
│  │  ├─ hero/
│  │  ├─ og/
│  │  ├─ icons/
│  │  └─ map/
│  └─ favicon.ico
├─ lib/
│  └─ utils.ts
├─ AGENTS.md
├─ README.md
└─ package.json
```

---

# 7) 작업 단계별 실행 계획

## Phase 1. 자료 정리 및 콘텐츠 구조화

* 업로드 이미지/문서 내용 정리
* 텍스트 데이터화
* 공개 가능한 정보/민감정보 구분
* 추가 제공 정보 반영

산출물:

* 데이터 초안
* 섹션 구조안

---

## Phase 2. 브랜드/디자인 시스템 정리

* 로고 배치 규칙 정의
* 컬러/폰트/컴포넌트 스타일 정의
* 카드/버튼/배지 스타일 정의

산출물:

* 디자인 토큰
* 공통 UI 스타일

---

## Phase 3. 이미지 자산 생성

* Hero 비주얼
* 정보 카드 아이콘
* OG 이미지
* 필요 시 장식 일러스트 생성

산출물:

* `/public/images/*` 자산 폴더

---

## Phase 4. 페이지 개발

* 레이아웃
* 헤더/푸터
* 섹션별 구현
* 데이터 바인딩
* 반응형 구현

---

## Phase 5. 품질 개선

* 모바일 가독성 점검
* 애니메이션 미세 조정
* 여백/정렬 점검
* 접근성 점검
* SEO/OG 설정

---

## Phase 6. 저장소/배포

* GitHub 저장소 생성
* 커밋/푸시
* Vercel 연결
* 프리뷰/운영 배포

---

# 8) 검수 체크리스트

## 콘텐츠 검수

* 행사명 정확성
* 집결장소 정확성
* 셔틀 정보 정확성
* 준비물/유의사항/문의 정확성
* 일정표/장소표 오탈자 점검

## UI/UX 검수

* 모바일 가독성
* CTA 버튼 동작
* sticky navigation 정상 동작
* 카드형 UI 정렬 일관성
* 로고 선명도 및 비율 유지

## 기술 검수

* `npm run lint`
* `npm run build`
* 반응형 동작
* 이미지 최적화
* metadata/OG 적용

## 배포 검수

* GitHub 업로드 완료
* Vercel Preview 정상
* Production 배포 정상
* 링크 공유 시 썸네일 정상

---

# 9) 최종 산출물

최종 결과물은 아래를 목표로 합니다.

1. 반응형 연합MT 랜딩페이지
2. 데이터 분리된 코드베이스
3. 숭실사이버대학교 로고 반영 완료
4. Hero/OG/아이콘 등 이미지 자산
5. GitHub 저장소
6. Vercel 배포 링크
7. README 문서
8. 필요 시 운영자 수정 가이드

---

# 10) AGENTS.md 개선안

```md
# SSCU Union MT Landing Page Rules

## Project Goal
Build a polished, mobile-first Korean landing page for the Soongsil Cyber University Union MT event.

## Requirements
- Use Next.js App Router, TypeScript, Tailwind CSS.
- Build a responsive one-page landing page.
- Keep schedules and locations as semantic HTML, not image-only content.
- Use uploaded source materials as the content basis.
- Use the uploaded Soongsil Cyber University logo as a primary brand asset.
- Keep all content data in /data files.
- Optimize for mobile first.
- Add sticky quick navigation.
- Include Hero, Highlights, Shuttle Info, Day 1 Schedule, Talent Show, Meeting Locations, Day 2 Schedule, Checklist, FAQ, Footer.
- Include SEO metadata and OG image support.

## Branding
- Use a calm, youthful, trustworthy visual tone.
- Use logo-inspired blue/teal colors.
- Use warm, clean backgrounds and strong readability.
- Never distort the logo.
- Preserve adequate logo padding and contrast.

## Image Asset Tasks
- Prepare hero visual.
- Prepare OG image.
- Prepare lightweight icon assets or section illustrations as needed.

## Public Info Rules
- Include official contact number: 02.828.5530
- Show shuttle info: Ansan Station 17:00~18:20 집중 운행
- Show preparation items and safety notice.

## Code Quality
- Run lint and build successfully.
- Write reusable components.
- Use accessible markup and alt text.
- Keep animations subtle.
```

---

# 11) Codex / 바이브 코딩용 작업 지시 프롬프트

아래 프롬프트를 그대로 사용하시면 됩니다.

---

## 프롬프트 1: 프로젝트 전체 구현용 마스터 프롬프트

```txt
Goal:
숭실사이버대학교 연합MT 안내 랜딩페이지를 제작한다.
행사 포스터 감성과 대학 행사 분위기를 살리면서도, 모바일에서 필요한 정보를 빠르게 찾을 수 있는 실사용형 랜딩페이지를 완성한다.

Context:
- 업로드된 자료를 기반으로 페이지를 제작한다.
- 참고 자료에는 1일차 일정표, 2일차 일정표, 장기자랑 순서표, 학과모임 장소표, 캠퍼스/행사장 안내 이미지, MT 정보 문서, 숭실사이버대학교 로고 이미지가 포함되어 있다.
- 랜딩페이지는 한국어로 제작한다.
- 행사 핵심 추가 정보는 아래를 반드시 반영한다:
  - 행사명: 숭실사이버대학교 연합MT
  - 슬로건: 로그 out, 설렘 on
  - 집결장소: 안산 중소벤처기업연수원
  - 셔틀안내: 안산역 17:00~18:20 집중 운행
  - 준비물: 편안한 복장, 세면도구, 설레는 마음!
  - 유의사항: 안전한 행사를 위해 진행 요원의 안내를 꼭 따라주세요.
  - 문의: 제23기 총학생회 (02.828.5530)

Tech Stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion (subtle only)

Constraints:
- 모바일 퍼스트로 설계한다.
- 일정표와 장소 정보는 이미지가 아니라 semantic HTML로 구현한다.
- 모든 콘텐츠 데이터는 /data 폴더로 분리한다.
- 숭실사이버대학교 로고를 헤더, 푸터, 필요 시 히어로 또는 OG 이미지에 활용한다.
- 로고를 왜곡하지 않는다.
- 디자인은 로고 기반의 청록/블루 톤, 밝은 배경, 높은 가독성을 유지한다.
- 한 페이지 랜딩 구조로 만든다.
- sticky quick navigation을 추가한다.
- 과도한 애니메이션은 사용하지 않는다.
- SEO metadata와 OG 이미지 구성을 포함한다.
- alt text와 접근성을 고려한다.

Required Sections:
1. Header
2. Hero
3. Highlights (집결장소, 셔틀안내, 준비물, 유의사항, 문의)
4. Shuttle Info
5. Day 1 Schedule
6. Talent Show Lineup
7. Meeting Locations
8. Day 2 Schedule
9. Checklist / 준비물 & 유의사항
10. FAQ
11. Footer

Image Asset Scope:
- Hero 배경 이미지 또는 분위기용 비주얼이 들어갈 수 있도록 구조를 만든다.
- OG 이미지가 들어갈 구조를 만든다.
- 필요 시 카드용 아이콘 또는 장식 이미지가 들어갈 수 있도록 public/images 구조를 만든다.

Done when:
- 모바일/태블릿/데스크톱에서 반응형이 자연스럽다.
- 콘텐츠가 데이터 파일 기반으로 렌더링된다.
- 로고 반영이 자연스럽고 브랜딩이 통일되어 있다.
- lint와 build가 통과한다.
- GitHub에 올리고 Vercel로 배포 가능한 상태다.
- README에 실행 방법과 수정 방법이 정리되어 있다.

Before coding:
1. 먼저 구현 계획을 짧게 요약한다.
2. 파일 구조를 제안한다.
3. 데이터 구조를 먼저 정의한다.
4. 그 다음 섹션별로 단계적으로 구현한다.
5. 마지막에 스타일과 접근성을 점검하고 정리한다.
```

---

## 프롬프트 2: 데이터 구조화 전용 프롬프트

```txt
업로드된 행사 자료를 바탕으로 랜딩페이지용 데이터 파일 구조를 먼저 설계해줘.

Requirements:
- /data 폴더에 들어갈 파일 목록을 설계한다.
- 각 파일의 TypeScript 타입과 예시 데이터를 작성한다.
- 최소한 아래 데이터 파일이 필요하다:
  - event-meta.ts
  - highlights.ts
  - shuttle.ts
  - schedule-day1.ts
  - schedule-day2.ts
  - talent-show.ts
  - meeting-locations.ts
  - faq.ts
- 페이지 컴포넌트에서 재사용하기 쉬운 구조로 만든다.
- 텍스트는 한국어로 작성한다.
- 문의 전화번호 02.828.5530을 반영한다.
```

---

## 프롬프트 3: UI 구현 전용 프롬프트

```txt
이미 정의된 데이터 구조를 기반으로 숭실사이버대학교 연합MT 안내 랜딩페이지의 UI를 구현해줘.

Requirements:
- Header, Hero, Highlights, Shuttle, Day1, Talent Show, Meeting Locations, Day2, Checklist, FAQ, Footer를 구현한다.
- Tailwind CSS 기반으로 정돈된 카드형 UI를 구성한다.
- 모바일에서 읽기 쉽고 버튼 터치가 편해야 한다.
- 숭실사이버대학교 로고를 헤더와 푸터에 반영한다.
- 섹션별 앵커 이동이 가능해야 한다.
- sticky quick nav를 추가한다.
- 섹션 제목과 카드 스타일을 통일감 있게 만든다.
- 일정은 타임라인 또는 카드형으로 구성한다.
- 학과모임 장소는 카드 + 지도 보조 이미지 구조로 만든다.
```

---

## 프롬프트 4: 디자인 폴리싱 전용 프롬프트

```txt
현재 구현된 랜딩페이지를 더 예쁘고 완성도 높게 다듬어줘.

Goals:
- 대학 행사 느낌과 설렘 있는 MT 분위기를 살린다.
- 하지만 정보 전달성과 가독성은 유지한다.

Focus:
- 여백과 레이아웃 리듬 개선
- 카드 시각 일관성 강화
- 버튼 스타일 개선
- Hero 시각 완성도 향상
- 배지, 아이콘, 구분선 등 디테일 보완
- 미세한 애니메이션 추가 (과하지 않게)
- 모바일 화면에서 첫 인상이 더 좋아지도록 개선

Constraints:
- 너무 화려하거나 산만하지 않게
- 로고와 본문 텍스트 대비 유지
- 접근성과 가독성 훼손 금지
```

---

## 프롬프트 5: GitHub 및 Vercel 배포 마무리 프롬프트

```txt
프로젝트를 GitHub 업로드와 Vercel 배포 준비가 끝난 상태로 정리해줘.

Requirements:
- README.md 작성
- 실행 방법, 빌드 방법, 수정 포인트 정리
- .gitignore 점검
- metadata 및 OG 관련 파일 점검
- 배포 전 lint와 build 점검
- 커밋 전 최종 체크리스트 제안
- GitHub 업로드 명령어와 Vercel 배포 순서를 안내
```

---

# 12) 이미지 생성용 작업 지시 프롬프트

대표님이 원하신 “랜딩페이지 작업에 필요한 이미지 생성”까지 포함하려면, 아래 프롬프트들도 함께 쓰면 좋습니다.

---

## 프롬프트 6: Hero 이미지 생성 지시 프롬프트

```txt
숭실사이버대학교 연합MT 랜딩페이지의 Hero 섹션에 사용할 배경 비주얼 이미지를 생성해줘.

Image Goal:
- 대학 행사, 청춘, 설렘, MT 분위기를 전달하는 감성적인 비주얼
- 랜딩페이지 상단에서 텍스트 뒤에 사용할 수 있어야 하므로 너무 복잡하면 안 된다
- 상단 또는 중앙에 텍스트가 올라가도 가독성이 유지되어야 한다

Style:
- 부드럽고 세련된 일러스트 또는 그래픽 스타일
- 청록/하늘색/밝은 회색 기반
- 깨끗하고 산뜻한 분위기
- 너무 유치하지 않고 대학 행사 느낌이 나야 한다

Avoid:
- 과도한 텍스트 삽입
- 복잡한 인물 묘사
- 산만한 배경
```

---

## 프롬프트 7: 아이콘 세트 생성 프롬프트

```txt
숭실사이버대학교 연합MT 랜딩페이지에 사용할 통일감 있는 아이콘 세트를 생성해줘.

Need Icons:
- 집결장소
- 셔틀
- 준비물
- 유의사항
- 문의
- 일정
- 학과모임 장소
- 숙소

Style:
- 심플하고 깔끔한 라인 아이콘 또는 둥근 카드형 아이콘
- 청록/블루 계열 중심
- 웹 UI에 잘 어울리는 현대적인 스타일
- 작은 크기에서도 식별 가능해야 한다

Requirements:
- 하나의 통일된 세트처럼 보여야 한다
- 배경이 투명하거나 밝은 배경에 어울려야 한다
```

---

## 프롬프트 8: OG 이미지 생성 프롬프트

```txt
숭실사이버대학교 연합MT 랜딩페이지 공유용 OG 이미지를 생성해줘.

Must Include:
- 숭실사이버대학교 로고
- 행사명: 숭실사이버대학교 연합MT
- 슬로건: 로그 out, 설렘 on
- 핵심 정보 일부:
  - 집결장소: 안산 중소벤처기업연수원
  - 셔틀: 안산역 17:00~18:20 집중 운행

Style:
- 깔끔하고 세련된 배너형 그래픽
- 카카오톡, 메신저, SNS 공유 썸네일로 잘 보이는 구성
- 로고 중심의 브랜드 일관성 유지
- 청록/블루 톤 기반
```

---

## 프롬프트 9: 섹션 장식 이미지 생성 프롬프트

```txt
숭실사이버대학교 연합MT 랜딩페이지에 사용할 소형 장식용 일러스트 이미지를 생성해줘.

Use Cases:
- 셔틀 안내 섹션 장식
- 준비물 섹션 장식
- 일정 섹션 장식
- 학과모임 장소 섹션 장식

Style:
- 미니멀하고 귀여운 감성
- 하지만 너무 유치하지 않게
- 청록, 하늘색, 코랄 포인트
- 웹 UI 카드와 잘 어울리는 일러스트 스타일

Requirements:
- 각 섹션을 시각적으로 돋보이게 하는 정도
- 본문 정보 전달을 방해하지 않을 것
```

---

# 13) 실무적으로 추가 추천하는 항목

추가로 넣으면 완성도가 더 올라갑니다.

## 추천 추가 기능

* 상단 `바로가기 버튼`
* 일정 섹션 접기/펼치기
* FAQ 아코디언
* “맨 위로” 버튼
* 지도 이미지 확대 보기
* 문의 전화 클릭 링크(`tel:`)

---

## 추천 메타 정보

* title: 숭실사이버대학교 연합MT 안내
* description: 집결장소, 셔틀안내, 일정표, 학과모임 장소, 준비물까지 한눈에 확인하는 숭실사이버대학교 연합MT 안내 페이지
* og:title / og:description / og:image 설정

---