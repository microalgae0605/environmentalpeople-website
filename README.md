# 환생사 | 환경을 생각하는 사람들

단체 소개 사이트입니다. 환생사가 **어떤 곳인지**, **어떤 활동을 하는지**, **어떤 성과를 냈는지**를 홈과 다섯 개의 상세 페이지로 소개합니다.
환경 뉴스 · 연구 · 일정 · 인재 프로필 같은 환경 정보는 [앨지닥터의 환경 작업실](https://environmentalplatform.com)에서 다룹니다. 두 사이트는 역할을 나눕니다.

| | 환생사 (이 사이트) | 앨지닥터의 환경 작업실 |
| --- | --- | --- |
| 다루는 것 | 단체 소개 · 활동 · 성과 · 함께하기 | 환경 뉴스 · 연구 동향 · 정책 · 일정 · 교육 자료 · 인재 프로필 |
| 바뀌는 주기 | 활동이 생길 때 | 매일 |

빌드 과정이 없는 정적 사이트(HTML · CSS · JS)라서 GitHub Pages에 그대로 올릴 수 있습니다.

## 디자인 원칙

**꾸밈보다 실제 기록이 먼저 보이게** 만들었습니다. 아래는 'AI가 만든 사이트' 점검 목록에서 흔히 지적되는 것들이라 쓰지 않습니다.
(참고: [ux-skill 'AI slop' 점검 목록](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design), [금지 목록](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list), [refero anti-ai-slop](https://github.com/referodesign/refero_skill))

| 쓰지 않는 것 | 대신 |
| --- | --- |
| 이모지 아이콘, 그라데이션 글자, 흐린 배경 도형, 반투명 흐림 머리글 | 단색, 선, 실제 사진 |
| 큰 숫자를 늘어놓은 통계 띠, 숫자 올라가는 효과 | 숫자를 넣은 문장 한두 줄 |
| 스크롤할 때마다 떠오르기, 자동으로 넘어가는 슬라이드, 사진 확대 효과 | 움직임 없음 (메뉴 · 탭 · 사진 넘김 버튼만) |
| 모든 링크 끝의 화살표, 제목 위 영문 대문자 라벨, 아무 데나 붙인 1 · 2 · 3 번호 | 밑줄 링크, 한국어 제목 |
| 같은 모양 카드 반복, 모든 섹션에 같은 선과 같은 여백 | 목록 · 표 · 사진 배치를 섹션마다 다르게 |
| AI로 만든 그림 | 활동 기록의 실제 사진 |
| "~을 혁신합니다" 같은 어디에나 맞는 문장 | 날짜, 기관 이름, 실제 한 일 |

- 제목은 G마켓 산스, 본문은 Pretendard (Pretendard만 쓰면 흔한 기본값처럼 보여서 제목 글꼴을 따로 씁니다)
- 단체의 초록을 홈 소개 영역과 주요 링크에 사용합니다
- 본문 17px · 줄간격 1.8 (KRDS 기준), 한글은 `keep-all`로 단어 단위 줄바꿈
- 모서리 4 · 8 · 완전 둥글게, 누르는 곳은 44px 이상
- 어두운 화면: 기기 설정을 따르고, 머리글의 달 모양 버튼으로 바꿀 수 있습니다
- 기본 규칙은 앨지닥터 작업실(`E:\algaedoctor-website\adm-mobile\assets\design.css`)과 같습니다
## 구성

```
index.html          홈 (핵심만: 한 줄 소개 · 사진, 하는 일 요약, 최근 성과 · 최근 활동, 참여 안내)
about.html          소개 (일하는 방식, 공동대표 · 정회원, 함께하는 곳)
work.html           하는 일 (분야별 프로젝트, 현장 사진)
impact.html         성과 (요약, 활동 분류, 대표 성과)
record.html         활동 기록 (이정표, 전체 기록 검색)
join.html           함께하기 (참여 방법, 연락처)
css/style.css       디자인
css/fonts.css       제목 글꼴 (G마켓 산스)
js/data.js          ← 내용은 여기만 고치면 됩니다 (모든 페이지 공용)
js/main.js          동작 (각 페이지에 있는 자리만 채웁니다)
assets/             로고 · 아이콘
assets/photos/      활동 사진 (가로 최대 1400px JPG)
```

머리글(메뉴)과 바닥글은 6개 HTML 파일에 똑같이 들어 있습니다. 메뉴를 바꿀 때는 6개 파일을 모두 고쳐 주세요.
## 내용 고치기 (`js/data.js`)

- **새 활동 기록**: `EP.historyRaw` 맨 위에 `분류|YYYY-MM|제목` 한 줄을 추가합니다. 공식 활동 글이 있으면 제목 뒤에 `|원문URL`를 붙여 원문을 연결할 수 있습니다.
  분류는 `교육 & 공론`, `정책 & 입법`, `봉사 & 실천`, `연구`, `회의`, `기타 활동` 중 하나입니다.
  첫 화면 숫자와 막대그래프는 이 목록에서 자동으로 계산됩니다.
- **사진**: `assets/photos/`에 `YYYY-MM-설명.jpg`로 넣고 `EP.photos`에 날짜 · 설명과 함께 추가합니다. 가로 1400px 이하로 줄여서 넣으세요.
- **정회원 수**: `EP.manualStats.members`
- **프로젝트 · 기관 · 사람 · 대표 성과**: 각각 `EP.projectGroups`, `EP.partners`, `EP.leaders` / `EP.talents`, `EP.highlights`
## 내 컴퓨터에서 보기

```powershell
python -m http.server 5173
```

그다음 브라우저에서 http://127.0.0.1:5173 을 엽니다.

## GitHub Pages로 올리기

1. GitHub에 새 저장소를 만들고 이 폴더를 올립니다.
2. 저장소 **Settings → Pages → Build and deployment**에서 `Deploy from a branch`, `main` / `(root)`를 고릅니다.
3. 몇 분 뒤 `https://<계정>.github.io/<저장소>/` 주소로 열립니다.

### 도메인(environmentalpeople.com) 옮기기

새 사이트를 충분히 확인한 뒤에 진행하세요. 그 전까지는 지금 아임웹 사이트가 그대로 열립니다.

1. 저장소 Settings → Pages → **Custom domain**에 `environmentalpeople.com`을 입력합니다 (`CNAME` 파일이 자동으로 생깁니다).
2. 도메인 업체의 DNS 설정에서 아임웹 레코드를 GitHub Pages 주소로 바꿉니다.
   - `A` 레코드 4개: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`는 `CNAME` → `<계정>.github.io`
3. 연결이 끝나면 **Enforce HTTPS**를 켭니다.

> 프로그램 모집, 설문, 정회원 수요조사, 프로젝트 의뢰, MOU 문의는 기존 아임웹 페이지로 연결됩니다. 도메인을 옮기기 전에 구글폼 같은 다른 폼으로 바꾸고 `EP.links`를 수정하세요.
