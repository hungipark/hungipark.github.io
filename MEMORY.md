# MEMORY

## Goal

- GitHub Pages용 프로페셔널 웹사이트 완성
- 반응형 데스크톱 및 모바일 지원
- `Games` 탭 구현
- 키보드와 모바일 터치로 조작 가능한 지렁이 게임 구현
- GitHub Pages 최초 배포
- Step 1의 `[게임 추가 기능:]` 반영

## Required Deliverables

- 프로젝트 루트의 `index.html`
- `styles.css`
- `script.js`
- 필요한 경우 별도 `game.js`
- 필요한 이미지 및 정적 assets
- `AORR.md`
- `MEMORY.md`

## Current Scope

- 정적 HTML, CSS, JavaScript
- 프로페셔널 웹사이트 콘텐츠
- 반응형 레이아웃
- `Games` 탭
- 지렁이 게임
- GitHub Pages 배포

## Out of Scope

- 백엔드 서버
- 데이터베이스
- 로그인 및 회원가입
- 결제
- 사용자 개인정보 수집
- 별도 승인 없는 외부 API
- 별도 승인 없는 프레임워크 전환

## Current State

- 현재 상태: GitHub Pages 배포 완료 및 원격 검증 통과
- 완료한 루프: 저장소 구조 확인, AORR 설계, Self-Correcting TDD 설계, 정적 사이트 기본 구조 초안 생성, 정적 웹사이트/게임 구현과 retry 기반 수정, GitHub Pages 배포
- 다음 루프: 없음 [사람 확인 필요]
- 현재 Retry 횟수: 2
- 현재 오류 fingerprint: 없음
- Blocker: 없음
- 마지막 정상 상태: `https://hungipark.github.io` 및 정적 자산이 HTTP 200으로 응답

## Guardrails

- 기존 개인 콘텐츠 임의 삭제 금지
- 확인되지 않은 경력이나 프로젝트 정보 생성 금지
- 테스트 삭제 또는 완화 금지
- 토큰 출력 금지
- 토큰을 HTML, CSS, JavaScript에 저장 금지
- 토큰을 Git에 커밋 금지
- `github_token.txt` 커밋 금지
- `env_settings.txt` 커밋 금지
- 백엔드 기능 추가 금지
- 대규모 리팩토링 금지
- 테스트를 통과시키기 위한 기능 제거 금지

## Acceptance Criteria

- 루트 `index.html` 존재
- 로컬 정적 서버에서 정상 로드
- CSS와 JavaScript 정상 로드
- 콘솔 오류 없음
- 모바일 및 데스크톱에서 레이아웃 정상
- `Games` 탭 정상 이동
- 지렁이 게임 정상 실행
- 키보드 조작 정상
- 모바일 터치 조작 정상
- 점수 및 재시작 정상
- GitHub Pages에서 HTTP 200 응답
- 배포된 사이트에서도 동일 기능 정상

## Retry Policy

- 하나의 오류당 최대 3회
- 동일 오류 fingerprint 2회 반복 시 중지
- 한 번의 Retry에서 하나의 원인만 수정
- Retry마다 동일 Verifier 재실행

## HITL Conditions

- 개인 프로필 내용 불명확
- 기존 콘텐츠 삭제 필요
- 요구사항 충돌
- GitHub 저장소 권한 부족
- GitHub Pages 설정 변경 필요
- 외부 서비스 추가 필요
- Retry 한계 도달

## Tool Policy

- Codex는 작업 제어, 파일 수정, 테스트 실행 담당
- 가능하면 Claude Code CLI를 독립 Verifier로 사용
- 실제 사용한 Claude 모델명 기록
- 토큰 값은 어떠한 실행 기록에도 남기지 않음

## Execution Log Template

- Loop ID
- 시작 시각
- 목표
- 시작 상태
- 가설
- Act
- 변경 파일
- Verifier
- 테스트 결과
- exit code
- 오류 fingerprint
- Retry 횟수
- 종료 상태
- 다음 작업
- 사람 확인 필요 항목

## Execution Log

### Loop ID
- `loop-001`

### 시작 시각
- [사람 확인 필요]

### 목표
- GitHub Pages에서 실행 가능한 정적 웹사이트의 가장 안전한 기본 구조 생성

### 시작 상태
- 프로젝트 루트에 문서 파일만 존재

### 가설
- 최소 HTML/CSS/JS 골격과 반응형 내비게이션만 추가하면 첫 정적 구조가 안전하게 확보된다

### Act
- `index.html`, `styles.css`, `script.js` 생성
- 모바일 viewport 설정
- `Home`, `About`, `Projects`, `Games`, `Contact` 섹션과 내비게이션 연결

### 변경 파일
- `index.html`
- `styles.css`
- `script.js`
- `MEMORY.md`

### Verifier
- `Get-ChildItem -Force -Name`
- `git status --short --branch`
- `python3 -m http.server 8765 --bind 127.0.0.1`
- `Invoke-WebRequest http://127.0.0.1:8765/`
- `Invoke-WebRequest http://127.0.0.1:8765/styles.css`
- `Invoke-WebRequest http://127.0.0.1:8765/script.js`
- `claude --version`

### 테스트 결과
- 파일 생성 확인 성공
- HTML 구조 내 링크와 `Games` 영역 확인 성공
- 로컬 서버 HTTP 응답 확인 실패

### exit code
- `Invoke-WebRequest` 단계 실패

### 오류 fingerprint
- `http://127.0.0.1:8765/` 연결 불가

### Retry 횟수
- `1`

### 종료 상태
- `RETRYING` 미진입, 1회 루프 종료

### 다음 작업
- [사람 확인 필요] 서버 실행 도구를 `python -m http.server` 또는 `npx serve .`로 재확인

### 사람 확인 필요 항목
- `python3.exe`가 실제 서버 실행기로 동작하지 않는 원인
- Claude Code에서 사용할 실제 Sonnet 모델명

### Loop ID
- `loop-002`

### 시작 시각
- [사람 확인 필요]

### 목표
- 프로페셔널 웹사이트의 핵심 영역과 지렁이 게임을 포함하는 정적 사이트 완성

### 시작 상태
- 문서 기반의 초기 정적 골격이 존재

### 가설
- 반응형 내비게이션, 프로페셔널 섹션, Snake 게임, 키보드/WASD, 터치 조작, 점수 및 재시작을 단일 정적 페이지에서 안정적으로 구현할 수 있다

### Act
- `index.html`을 프로페셔널 섹션과 `Games` 영역을 포함하는 구조로 재작성
- `styles.css`를 반응형 레이아웃과 게임 UI에 맞춰 재작성
- `script.js`에 모바일 메뉴 토글, Snake 게임 로직, 점수/최고 점수, 충돌, 재시작, 일시정지, 키보드 및 터치 입력을 구현
- `Pause` 상태 전이와 `hidden` 표시 가드를 순차 수정
- Claude Code CLI 검토를 독립 Verifier로 수행

### 변경 파일
- `index.html`
- `styles.css`
- `script.js`
- `MEMORY.md`

### Verifier
- `Get-ChildItem -Force -Name`
- `node --check .\\script.js`
- 임시 Node 정적 서버
- `Invoke-WebRequest http://127.0.0.1:8765/`
- `Invoke-WebRequest http://127.0.0.1:8765/styles.css`
- `Invoke-WebRequest http://127.0.0.1:8765/script.js`
- `& 'F:\\program\\CLAUDE\\claude.ps1' --print --output-format json --model sonnet ...`
- `claude --version`

### 테스트 결과
- `index.html`, `styles.css`, `script.js` HTTP 200 응답 확인
- `node --check` 통과
- Claude Code CLI 검토에서 Pause-before-Start 문제와 overlay hidden 표시 문제가 각각 발견되어 수정 후 최종 해결 확인
- 브라우저 수동 렌더 검증은 이 환경에서 직접 수행하지 못함

### exit code
- 모두 0 또는 Claude CLI 정상 종료

### 오류 fingerprint
- 없음

### Retry 횟수
- `2`

### 종료 상태
- `VERIFYING` 후 정적 검증 통과, 브라우저 수동 확인만 남음

### 다음 작업
- [사람 확인 필요] 브라우저에서 375px, 768px, 1440px 렌더를 눈으로 확인
- [사람 확인 필요] GitHub remote와 배포 승인 판단

### 사람 확인 필요 항목
- 실제 브라우저 렌더와 게임 조작감
- GitHub 저장소/Pages 설정
- 실제 배포 승인 여부
- Claude Code의 실제 Sonnet 5 세부 모델 표기

### Loop ID
- `loop-003`

### 시작 시각
- [사람 확인 필요]

### 목표
- GitHub Pages 최초 배포와 원격 검증 완료

### 시작 상태
- 로컬 구현 완료, 원격 저장소와 GitHub Pages 배포 미완료

### 가설
- 로컬에서 검증된 정적 사이트는 원격 `main` 브랜치에 푸시한 뒤 GitHub Pages에서 동일하게 동작한다

### Act
- git repository 초기화
- remote `origin` 연결
- 로컬 구현 파일 커밋
- 원격 `main` 브랜치와 병합
- GitHub Pages 원격 저장소에 push
- 배포 주소 HTTP 200 확인

### 변경 파일
- `AORR.md`
- `MEMORY.md`
- `README.md`
- `index.html`
- `script.js`
- `styles.css`

### Verifier
- `git status --short --branch`
- `git rev-parse --short HEAD`
- `git log --oneline -n 3`
- `Invoke-WebRequest https://hungipark.github.io`
- `Invoke-WebRequest https://hungipark.github.io/index.html`
- `Invoke-WebRequest https://hungipark.github.io/styles.css`
- `Invoke-WebRequest https://hungipark.github.io/script.js`

### 테스트 결과
- 원격 push 성공
- `https://hungipark.github.io` HTTP 200
- `https://hungipark.github.io/index.html` HTTP 200
- `https://hungipark.github.io/styles.css` HTTP 200
- `https://hungipark.github.io/script.js` HTTP 200

### exit code
- 커밋 및 푸시 명령 성공, 일부 credential helper lock 경고 존재

### 오류 fingerprint
- 없음

### Retry 횟수
- `2`

### 종료 상태
- `DEPLOYED`

### 다음 작업
- 없음

### 사람 확인 필요 항목
- 배포된 사이트의 실제 브라우저 조작감

## Step 8: Change Request 접수 (2026-07-14)

### 마지막 정상 배포 commit
- `1f7bcb0` (`Record deployment status`, 2026-07-14 14:51:32 +0900)

### 마지막 정상 배포 URL
- `https://hungipark.github.io` — WebFetch로 재확인, 로컬 소스와 동일 상태(기존 `[사람 확인 필요]` 플레이스홀더 그대로 남아있음)

### 새로운 전체 Change Request ID
- `CR-SET-20260714-01` (상세는 `CHANGE_REQUEST.md` 참고)

### Change Item 목록
- CR-001: D-pad 클릭 시 게임 미시작 버그 수정 (BUG, GAME_CONTROL) — READY
- CR-002: Games 섹션에 게임 규칙 description 추가 (CONTENT, GAME_STATE, UI_UX) — READY(1차), 후속 갱신 필요
- CR-003: 조작 버튼을 게임 우측에, 그 아래 규칙 텍스트 배치 (UI_UX, RESPONSIVE) — READY(CR-002 이후)
- CR-004: 뱀 길이 3의 배수마다 색상 변경 (GAME_ENTITY, GAME_EFFECT) — READY
- CR-005: 뱀 길이 10의 배수마다 폭 1.5배 (GAME_ENTITY, GAME_LOGIC) — HITL_REQUIRED
- CR-006: 뱀 길이 5의 배수마다 속도 0.05배씩 증가 (GAME_LOGIC) — HITL_REQUIRED
- CR-007: 전체 디자인 Material Design(M3) 참고 리디자인 (UI_UX, REFACTOR, SPEC_CHANGE) — HITL_REQUIRED
- CR-008: Projects 카드 이름=게임명, 소개=게임 규칙 (CONTENT, INFORMATION_ARCHITECTURE) — READY(CR-002 이후)
- CR-009: Contact 섹션 임의 placeholder 정보 기입 (CONTENT) — READY

### 사용자 요청 요약
- 게임: 시작/재시작이 키보드·화면 버튼 모두에서 즉시 동작, Games 섹션에 규칙 설명 추가, 조작 버튼을 게임 우측·그 아래 규칙 배치, 뱀 길이 3배수마다 색상 변경, 10배수마다 폭 1.5배, 5배수마다 속도 0.05배씩 증가
- 웹사이트: 전체 디자인을 Material Design(M3) 참고, Projects 카드에 게임명/규칙 반영, Contact에 임의 정보 기입

### 참고 자료
- Material Design 3: `https://m3.material.io/`

### 현재 상태
- 전체 상태: `CHANGE_PLANNED` (일부 항목 `HITL_REQUIRED`)
- 이번 단계에서는 코드 수정, commit, push, 재배포를 수행하지 않음

### 새 완료 기준
- `CHANGE_REQUEST.md` 각 CR 항목의 "완료 기준" 필드 참고. CR-005/006/007은 HITL 확정 후 재정의 예정

### 루프 실행 순서
1. LOOP-1 (CR-001)
2. LOOP-2 (CR-004)
3. LOOP-3 (CR-009)
4. LOOP-4 (CR-005, HITL 대기)
5. LOOP-5 (CR-006, HITL 대기)
6. LOOP-6 (CR-002 1차)
7. LOOP-7 (CR-008)
8. LOOP-8 (CR-003)
9. LOOP-9 (CR-007, HITL 대기)
10. LOOP-10 (CR-002 2차, CR-005/006 반영, HITL 해결 후)
11. LOOP-11 (전체 회귀 테스트)
12. LOOP-12 (GitHub Pages 호환성 검증)
13. LOOP-13 (재배포 승인)

### 다음 Step 9에서 실행할 첫 번째 Loop ID
- `LOOP-1` (CR-001, D-pad 시작 버그 수정 — 위험도 LOW, HITL 없음, 즉시 실행 가능)

### Rollback 기준
- 각 루프 적용 후 회귀 테스트 실패 시 해당 루프의 변경 파일만 기준선 커밋(`1f7bcb0`) 상태로 되돌림
- 전체 통합 후 GitHub Pages 배포 이후 문제가 발견되면 `1f7bcb0`으로 되돌리고 원인 분류 후 재시도

### 사람 확인 필요 항목
- CR-002: CR-005/006 미확정 상태에서 규칙 설명 문구 표기 방식
- CR-003: "키보드"가 화면 D-pad를 의미하는지 재확인
- CR-004: 색상 팔레트 값 및 교체 규칙
- CR-005: 폭 증가 누적 방식(복리/고정/계단식), 충돌판정 적용 여부, 상한선
- CR-006: 기존 점수 기반 속도 공식과의 관계(대체/병행), 정확한 가속 수식, 하한 처리
- CR-007: M3 적용 범위, 다크모드, 폰트 변경(외부 CDN 여부), 브랜드 아이덴티티 유지 수준
- CR-008: 게임 공식 명칭

## Step 9: Change Request 실행 (2026-07-14)

### 변경 전 기준선 (코드 수정 전 확인)

- **변경 전 commit hash**: `1f7bcb0` (변경 전 재확인, 기준선과 동일)
- **마지막 정상 배포 commit**: `1f7bcb0`
- **마지막 정상 배포 URL**: `https://hungipark.github.io`
- **변경 전 Git 상태**: `main` 브랜치, origin과 동일. 단, Step 8 산출물(`CHANGE_REQUEST.md` 신규, `AORR.md`/`MEMORY.md` 수정)이 아직 커밋되지 않은 상태로 working tree에 남아있었음(코드 파일은 기준선과 동일)
- **기존 테스트 결과**: `node --check script.js` 통과, 임시 정적 서버로 `index.html`/`styles.css`/`script.js` HTTP 200 확인(Step 7 로그와 동일 결과 재확인)
- **수정 전 웹사이트 상태**: About/Experience/Projects/Research/Contact 섹션에 `[사람 확인 필요]` 플레이스홀더 다수 존재, Games 섹션에는 규칙 설명 없이 조작 안내 문구만 존재, 조작 클러스터(D-pad)가 캔버스 아래 세로 배치
- **수정 전 게임 상태**: 뱀 렌더링은 머리/몸통 고정 2색, 길이 기반 색상·폭·속도 변화 없음, D-pad 방향 버튼 클릭 시 게임 미시작 버그 존재(키보드는 정상)
- **Rollback 기준**: 아래 각 Loop에서 회귀 테스트 실패 시 해당 Loop가 수정한 파일만 기준선 커밋(`1f7bcb0`)의 해당 파일 상태로 되돌림. 전체가 문제될 경우 `1f7bcb0`으로 전체 되돌림

### Claude Code CLI 상태

- `F:\program\CLAUDE\claude.ps1` 실행 시 `node_modules/@anthropic-ai/claude-code/bin/claude.exe`를 찾지 못해 실행 불가(`ENVIRONMENT` 분류, 이전 세션에서 확인된 C 드라이브 여유 공간 0바이트 문제와 연관 가능)
- 대체 Verifier: `node --check`, 임시 Node 정적 서버 + `Invoke-WebRequest`, `Select-String`(Grep 도구도 동일 사유로 불가), 코드 리뷰

### Execution Log

#### Loop ID
- `loop-004` (AORR `LOOP-1`, CR-001)

#### Change Item ID
- CR-001

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED`

#### 가설
- 키보드 핸들러에 있는 "시작 전/게임오버 아님 상태에서 자동 시작" 조건을 D-pad 클릭 핸들러에도 동일하게 추가하면 두 입력 경로가 동등해진다

#### Act
- `script.js`의 `directionButtons` 클릭 핸들러에 `if (!state.running && !state.gameOver) startLoop();` 추가

#### 변경 파일
- `script.js`

#### Verifier
- `node --check .\script.js`

#### 결과
- 통과. 코드 조건이 키보드 핸들러와 동일함을 확인

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-005`

#### 현재 정상 commit 후보
- 아직 커밋 안 함(로컬 변경 상태)

#### Rollback 기준
- 실패 시 `script.js`의 해당 핸들러만 기준선 상태로 되돌림

---

#### Loop ID
- `loop-005` (AORR `LOOP-2`, CR-004)

#### Change Item ID
- CR-004

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED`

#### 가설
- 길이를 3으로 나눈 몫(`colorStage`)을 팔레트 인덱스로 사용하면 상태를 별도로 추적하지 않아도 길이 변화에 따라 자동으로 색상이 바뀌고, `resetGame`이 길이를 초기화하므로 재시작 시 자동으로 리셋된다

#### Act
- `BODY_COLOR_PALETTE` 상수 추가, `drawSnake()`에서 `colorStage = Math.floor(state.snake.length / 3)` 기반으로 몸통 색상 계산

#### 변경 파일
- `script.js`

#### Verifier
- `node --check .\script.js`, 수식 기반 코드 추적(길이 3/6/9/12 → colorStage 1/2/3/4)

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-006`

#### 현재 정상 commit 후보
- 아직 커밋 안 함

#### Rollback 기준
- 실패 시 `BODY_COLOR_PALETTE` 및 `drawSnake()` 변경분만 되돌림

---

#### Loop ID
- `loop-006` (AORR `LOOP-3`, CR-009)

#### Change Item ID
- CR-009

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED`

#### 가설
- `example.com` 계열 더미 값은 실존 서비스를 사칭하지 않으면서도 "임시 정보"임을 시각적으로 알아볼 수 있다

#### Act
- `index.html` Contact 섹션 Email/Links를 placeholder로 교체, 안내 문구 추가

#### 변경 파일
- `index.html`

#### Verifier
- 임시 Node 정적 서버 + `Invoke-WebRequest`(HTTP 200), HTML 구조 육안 검토

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-007`

#### 현재 정상 commit 후보
- 아직 커밋 안 함

#### Rollback 기준
- 실패 시 Contact 섹션 마크업만 되돌림

---

#### Loop ID
- `loop-007` (AORR `LOOP-6`, CR-002 1차)

#### Change Item ID
- CR-002

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED (1차)`

#### 가설
- CR-005/006이 미확정인 상태에서도 확정된 규칙(조작/승패/점수/CR-004 색상 효과)만 먼저 설명하고, 미확정 효과는 "예정"으로 명시하면 회귀 없이 1차 완료로 처리할 수 있다

#### Act
- `control-cluster`에 `.game-rules` 블록 추가(목록형 규칙 설명), `styles.css`에 관련 스타일 추가, 미사용 `.game-help` 선택자 정리

#### 변경 파일
- `index.html`, `styles.css`

#### Verifier
- 임시 정적 서버 HTTP 200, `Select-String`으로 `script.js`에 `.game-help`/`.game-rules` 참조 없음(JS 의존성 없음) 확인

#### 결과
- 통과(1차 범위)

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-008` (CR-008), 이후 `loop-009`(CR-003). CR-005/006 해결 후 `loop-010`(2차 갱신) 예정

#### 현재 정상 commit 후보
- 아직 커밋 안 함

#### Rollback 기준
- 실패 시 `.game-rules` 블록과 관련 CSS만 되돌림

---

#### Loop ID
- `loop-008` (AORR `LOOP-7`, CR-008)

#### Change Item ID
- CR-008

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED`

#### 가설
- CR-002에서 확정한 규칙 요약 문구를 그대로 재사용하면 콘텐츠 일관성을 유지하면서 중복 작성을 피할 수 있다

#### Act
- Projects 카드 1개를 게임명("지렁이 게임 (Snake)", 잠정값) + CR-002 규칙 요약으로 교체

#### 변경 파일
- `index.html`

#### Verifier
- 임시 정적 서버 HTTP 200, CR-002 텍스트와 일관성 대조

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-009`

#### 현재 정상 commit 후보
- 아직 커밋 안 함

#### Rollback 기준
- 실패 시 해당 Projects 카드만 되돌림

---

#### Loop ID
- `loop-009` (AORR `LOOP-8`, CR-003)

#### Change Item ID
- CR-003

#### 시작 및 종료 상태
- 시작: `READY` / 종료: `PASSED`(브라우저 실측 보류)

#### 가설
- `grid-template-areas`로 `.game-app`을 재구성하면 DOM 순서를 바꾸지 않고도 ≥769px에서 2컬럼(캔버스/조작+규칙), ≤768px에서 기존과 동일한 1컬럼 스택을 만들 수 있다

#### Act
- `.game-app`에 `grid-template-columns`/`grid-template-areas` 추가, `game-toolbar`/`game-stage`/`control-cluster`에 `grid-area` 지정, `@media (max-width:768px)`에 단일 컬럼 오버라이드 추가

#### 변경 파일
- `styles.css`

#### Verifier
- 임시 정적 서버 HTTP 200, CSS 구조 검토, 769px 경계 컬럼 폭 수식 검증(가로 스크롤·겹침 없음)

#### 결과
- 정적/수식 검증 통과. **실제 브라우저 렌더링(375/768/1440px) 미수행 — 한계로 기록**

#### exit code
- 0

#### 오류 fingerprint
- 없음(단, 브라우저 미검증 항목 존재)

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-010`(부분 회귀 테스트)

#### 현재 정상 commit 후보
- 아직 커밋 안 함

#### Rollback 기준
- 실패 시 `.game-app` 관련 CSS만 기준선으로 되돌림

#### 사람 확인 필요 항목
- 375px/768px/1440px 실제 브라우저 렌더링 확인, "키보드"=D-pad 해석 확인

---

#### Loop ID
- `loop-010` (AORR `LOOP-11`, 부분 회귀 테스트)

#### Change Item ID
- CR-001, CR-002(1차), CR-003, CR-004, CR-008, CR-009 (완료 항목 전체)

#### 시작 및 종료 상태
- 시작: `VERIFYING` / 종료: `PASSED`(완료 항목 범위 한정, 전체 세트 기준으로는 `BLOCKED`)

#### 가설
- 이번 Step에서 수정한 파일 범위가 작아(핸들러 조건 추가, 렌더링 색상 계산, 콘텐츠 텍스트, CSS 레이아웃) 기존 게임 로직·내비게이션·다른 섹션에는 영향이 없을 것이다

#### Act
- 전체 회귀 테스트 항목 중 정적으로 확인 가능한 항목 수행(웹사이트/게임 로직/GitHub Pages 호환성 파트)

#### 변경 파일
- 없음(검증 전용)

#### Verifier
- `node --check script.js`, 임시 정적 서버 HTTP 200(3개 파일), 키보드/스와이프/버튼 핸들러 무변경 확인, 내비게이션 앵커 무변경 확인, `cards-grid`/`contact-grid`/`timeline-grid` 구조 무변경 확인, GitHub Pages 상대 경로·외부 CDN 미도입 확인

#### 결과
- 정적 검증 전 항목 통과. **375/768/1440px 실브라우저 렌더링, 실제 클릭/터치 조작, 콘솔 오류 확인은 브라우저 환경 부재로 미수행**

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- 없음(CR-005/006/007 HITL 해결 전까지 대기). HITL 해결 후 `loop-011`(LOOP-9/10, LOOP-12, LOOP-13)로 이어짐

#### 현재 정상 commit 후보
- 로컬 변경 상태(`script.js`, `index.html`, `styles.css`)는 아직 커밋되지 않음. 기준선 `1f7bcb0`은 여전히 마지막 정상 배포 commit으로 유효

#### Rollback 기준
- 사용자가 이번 Step 9 변경분 커밋을 원하지 않을 경우, 아래 3개 파일을 `git checkout 1f7bcb0 -- script.js index.html styles.css`로 되돌릴 수 있음(사용자 승인 필요, 임의 실행 금지)

#### 사람 확인 필요 항목
- CR-005: 폭 증가 누적 방식, 충돌판정 적용 여부, 상한선
- CR-006: 기존 점수 기반 속도 공식과의 관계, 정확한 가속 수식, 하한 처리
- CR-007: M3 적용 범위, 다크모드, 폰트, 브랜드 아이덴티티 유지 수준
- CR-003/008: 해석·잠정값 확인(진행에는 지장 없음)
- 375/768/1440px 실제 브라우저 렌더링 수동 확인(모든 완료 항목 공통)

### 현재 상태 (Step 9 갱신, CR-007 완료 후)

- 전체 상태: `CHANGE_PLANNED` — 로컬 변경 완료 조건(섹션 16) 중 "HITL_REQUIRED 항목이 남아있지 않음"이 충족되지 않아 `DEPLOY_APPROVAL_REQUIRED`로 전환하지 않음
- PASSED(로컬, 브라우저 미검증): CR-001, CR-002(1차), CR-003, CR-004, CR-007, CR-008, CR-009 (7개)
- HITL_REQUIRED(사용자로부터 수치 대기 중): CR-005, CR-006 (2개)
- 사용자가 "전체 완료 후 일괄 배포"를 선택했으므로, commit/push/재배포는 CR-005/006까지 완료된 뒤에 진행
- 마지막 정상 배포 commit/URL은 Step 7과 동일하게 유지: `1f7bcb0`, `https://hungipark.github.io`

### Step 9 후속 사용자 결정 (2026-07-14)

- **CR-007**: 사용자가 "M3 색상 팔레트로 전면 교체"를 확정함. 상태 `HITL_REQUIRED` → `READY`. 단, Roboto 계열 폰트 적용을 위한 외부 CDN 추가는 "외부 서비스 추가"에 해당하여 별도 승인 필요(HITL 유지) — 승인 전까지는 시스템 폰트 대체제로 구현 예정
- **CR-005**: 사용자가 "직접 알려주기"를 선택 — 정확한 폭 증가 수식·충돌판정 적용 여부·상한값을 사용자로부터 추가로 확인해야 구현 착수 가능. 상태 `HITL_REQUIRED` 유지
- **CR-006**: 사용자가 "직접 알려주기"를 선택 — 정확한 속도 증가 수식과 기존 점수 기반 공식과의 관계를 사용자로부터 추가로 확인해야 구현 착수 가능. 상태 `HITL_REQUIRED` 유지
- **배포 방식(수정)**: 재배포 승인 질문에서 사용자가 최종적으로 "아니오, 나머지 항목까지 다 끝내고 한번에"를 선택함(앞서 "완료된 6개 항목만 먼저 배포"를 선호한다고 답했으나, 실제 승인 시점에는 전체 완료 후 일괄 배포를 선택). **6개 완료 항목의 commit/push는 보류하고, CR-005/006/007까지 모두 완료한 뒤 한 번에 배포하기로 확정**
- **다음 Step에서 실행할 첫 번째 Loop ID**: `LOOP-9`(CR-007, M3 팔레트 전면 교체 — 방향 확정되어 즉시 착수 가능, 폰트는 시스템 대체제 사용). `LOOP-4`/`LOOP-5`(CR-005/006)는 사용자로부터 정확한 수식·수치를 받는 대로 착수. 전체 완료 후 `LOOP-11`(전체 회귀 테스트) → `LOOP-12` → `LOOP-13`(일괄 배포 승인) 순으로 진행

#### Loop ID
- `loop-011` (AORR `LOOP-9`, CR-007)

#### Change Item ID
- CR-007

#### 시작 및 종료 상태
- 시작: `READY`(사용자 결정 후) / 종료: `PASSED`(브라우저 실측 보류)

#### 가설
- 기존 CSS가 `--bg,--panel,--text,--muted,--accent,--border,--shadow,--radius` 등 공용 변수로 대부분의 색상을 참조하고 있으므로, `:root`의 변수 값만 M3 baseline 팔레트로 교체하면 각 선택자를 개별적으로 고치지 않아도 전체 사이트가 재스킨된다. 단, 하드코딩된 rgba 리터럴(구 티얼/앰버 색상)은 별도로 찾아 교체해야 한다

#### Act
- `:root`에 M3 baseline light scheme 토큰(`--md-primary` 등) 추가, 기존 변수들을 M3 역할에 재매핑
- `body` 배경 그라디언트, `.brand-mark`, `.button-primary`/`.button-secondary`, `.stat-list li`, `.scoreboard > div`, `.game-stage` 배경, `.game-canvas` 테두리, `.primary-nav` 배경의 하드코딩된 구 팔레트 값을 M3 톤으로 교체
- `font-family`에 `"Roboto"`를 CDN 없이 1순위로 추가

#### 변경 파일
- `styles.css`

#### Verifier
- CSS 중괄호 균형 검사(정규식 카운트, 87/87 일치), 임시 Node 정적 서버 + `Invoke-WebRequest`(HTTP 200 ×3), `node --check script.js`(회귀 확인용), `Select-String`으로 잔여 구 팔레트 리터럴(`15, 118, 110` 등) 검색 후 전량 교체 확인

#### 결과
- 통과(정적 검증). **375/768/1440px 실제 렌더링, 색상 대비 접근성 확인은 브라우저 부재로 미수행**

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- 사용자로부터 CR-005/006 수치를 받으면 `loop-004`(LOOP-4, CR-005)부터 진행

#### 현재 정상 commit 후보
- 로컬 변경 상태, 아직 커밋하지 않음(사용자가 "전체 완료 후 일괄 배포"를 선택함)

#### Rollback 기준
- 실패 시 `:root` 팔레트 변수와 위에 나열된 하드코딩 교체분만 기준선으로 되돌림

#### 사람 확인 필요 항목
- Roboto 외부 CDN 추가 여부(현재 시스템 폰트로 대체 적용 중)
- 375/768/1440px 실제 브라우저 렌더링 및 색상 대비 수동 확인

### Step 9 사용자 수치 확정 및 최종 완료 (2026-07-14)

- 사용자가 CR-005/CR-006의 정확한 수치를 제공함: "뱀 길이 10의 배수마다 폭이 0.5씩 증가(1, 1.5, 2, 2.5, ...)", "뱀 길이 5의 배수마다 속도 0.05배 증가(1, 1.05, 1.1, 1.15, ...)"

#### Loop ID
- `loop-012` (AORR `LOOP-4`, CR-005)

#### Change Item ID
- CR-005

#### 시작 및 종료 상태
- 시작: `HITL_REQUIRED` → `READY` / 종료: `PASSED`

#### 가설
- 요청된 수열(1, 1.5, 2, 2.5...)은 `1 + 0.5 * floor(길이/10)`으로 정확히 재현되며, 렌더링 시 세그먼트를 셀 중심 기준으로 확대하면 좌표·충돌판정 로직을 건드리지 않고도 "폭 증가"를 구현할 수 있다

#### Act
- `WIDTH_STEP=0.5`, `WIDTH_STEP_LENGTH=10` 상수 추가
- `computeWidthMultiplier(length)` 함수 추가
- `drawSnake()`에서 `size = baseSize * widthMultiplier`로 변경하고, `px/py`를 세그먼트 중심(`segment.x*cell+cell/2` 등) 기준으로 재계산하여 크기가 커져도 셀 중심에서 대칭으로 확대되도록 함
- 머리 눈 위치(`eyeOffsetX/Y`, `eyeSize`)를 `cell` 대신 `size`(=커진 머리 크기) 기준으로 변경

#### 변경 파일
- `script.js`

#### Verifier
- `node -e`로 길이 [3,5,9,10,15,20,25,30,40,50] 대입 → 배수 [1,1,1,1.5,1.5,2,2,2.5,3,3.5] 산출 확인(요청 수열과 일치)
- `node --check script.js`

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-013`

#### 현재 정상 commit 후보
- 로컬 변경 상태, 아직 커밋하지 않음

#### Rollback 기준
- 실패 시 `WIDTH_STEP`/`computeWidthMultiplier`/`drawSnake()` 변경분만 되돌림

#### 사람 확인 필요 항목
- 폭 증가를 충돌판정(히트박스)에는 적용하지 않고 렌더링에만 적용하기로 구현팀이 판단함 — 의도와 다르면 별도 요청 필요
- 상한을 두지 않고 요청 수식 그대로 적용함 — 의도와 다르면 상한값 지정 필요

---

#### Loop ID
- `loop-013` (AORR `LOOP-5`, CR-006)

#### Change Item ID
- CR-006

#### 시작 및 종료 상태
- 시작: `HITL_REQUIRED` → `READY` / 종료: `PASSED`

#### 가설
- 요청된 수열(1, 1.05, 1.1, 1.15...)은 `1 + 0.05 * floor(길이/5)`로 정확히 재현되며, 길이 3(게임 시작)에서 배수 1(=BASE_TICK_MS)로 시작하는 완결된 수열이므로 기존 "점수/40 기반" 공식을 유지한 채 병행하면 사용자가 제시한 수열과 실제 체감 속도가 어긋난다. 따라서 기존 공식을 이 함수로 완전히 대체하는 것이 사용자 의도에 더 부합한다

#### Act
- `SPEED_STEP=0.05`, `SPEED_STEP_LENGTH=5` 상수 추가
- `computeTickMs(length)` 함수 추가(`MIN_TICK_MS` 하한 유지)
- 먹이 섭취 시 `state.tickMs = Math.max(MIN_TICK_MS, BASE_TICK_MS - Math.floor(state.score/40)*8)`를 `state.tickMs = computeTickMs(state.snake.length)`로 교체
- `resetGame()`의 `state.tickMs = BASE_TICK_MS`도 `state.tickMs = computeTickMs(state.snake.length)`로 교체(일관성)

#### 변경 파일
- `script.js`

#### Verifier
- `node -e`로 길이 [3,5,9,10,15,20,25,30,40,50,95,100] 대입 → tickMs가 145ms에서 시작해 75ms(하한)까지 단조 감소함을 확인
- `node --check script.js`

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-014`(LOOP-10, 규칙 설명 텍스트 최종 갱신)

#### 현재 정상 commit 후보
- 로컬 변경 상태, 아직 커밋하지 않음

#### Rollback 기준
- 실패 시 `SPEED_STEP`/`computeTickMs`/두 호출 지점만 되돌림

#### 사람 확인 필요 항목
- 기존 점수 기반 속도 공식을 완전히 대체했음(병행 아님) — 의도와 다르면 별도 요청 필요

---

#### Loop ID
- `loop-014` (AORR `LOOP-10`, CR-002 2차 + CR-008 갱신)

#### Change Item ID
- CR-002, CR-008

#### 시작 및 종료 상태
- 시작: `BLOCKED` → `READY` / 종료: `PASSED`

#### 가설
- CR-005/006이 확정되었으므로 "예정" 문구를 확정된 수식 설명으로 교체하면 CR-002/008의 완료 기준(규칙 설명 완전성)을 마저 충족할 수 있다

#### Act
- `index.html`의 `.game-rules` 목록과 Projects 카드 설명에서 폭/속도 "예정" 문구를 확정 수식 설명으로 교체
- 더 이상 쓰이지 않는 `.game-rules-pending` CSS 규칙을 `styles.css`에서 삭제

#### 변경 파일
- `index.html`, `styles.css`

#### Verifier
- 정적 서버 HTTP 200, CSS 중괄호 균형(86/86) 재확인, `Select-String`으로 `.game-rules-pending` 잔여 참조 없음 확인 후 삭제

#### 결과
- 통과

#### exit code
- 0

#### 오류 fingerprint
- 없음

#### Retry 횟수
- 0

#### 다음 Loop
- `loop-015`(전체 회귀 테스트, LOOP-11/12/13)

#### 현재 정상 commit 후보
- 로컬 변경 상태, 아직 커밋하지 않음

#### Rollback 기준
- 실패 시 `.game-rules`/Projects 카드 텍스트만 되돌림

### 현재 상태 (Step 9 최종 갱신 — 전체 9개 Change Item 완료)

- 전체 상태: `CHANGE_PLANNED` → 로컬 변경·정적 검증·부분 회귀 테스트 전체 완료, 배포 승인 대기
- PASSED(로컬, 브라우저 미검증): CR-001, CR-002(1·2차), CR-003, CR-004, CR-005, CR-006, CR-007, CR-008, CR-009 (9개 전체)
- HITL_REQUIRED: 없음(모두 해결됨)
- 잔여 확인 권고(배포를 막지 않음): 색상 팔레트/게임명 잠정값, D-pad="키보드" 해석, Roboto CDN 미승인(시스템 폰트로 대체), 375/768/1440px 브라우저 실측 미수행
- 마지막 정상 배포 commit/URL: `1f7bcb0`, `https://hungipark.github.io` (Step 9 변경분은 아직 커밋 전)
- 다음 Step에서 실행할 Loop: 사용자 재배포 승인 시 `LOOP-13`(commit → push → GitHub Pages 배포 → 배포 후 검증)
- Rollback 기준: 사용자가 배포를 원하지 않을 경우 `git checkout 1f7bcb0 -- index.html script.js styles.css`로 코드 3개 파일만 기준선으로 되돌릴 수 있음(사용자 승인 필요, 임의 실행 금지). `CHANGE_REQUEST.md`/`AORR.md`/`MEMORY.md`는 계획 문서이므로 되돌리지 않음

### Step 9 배포 실행 (2026-07-14, 사용자 승인 후)

- 사용자가 "예, 지금 배포"를 승인함

#### Loop ID
- `loop-015` (AORR `LOOP-13`, 재배포)

#### Change Item ID
- 전체(CR-001~CR-009)

#### 시작 및 종료 상태
- 시작: `DEPLOY_APPROVAL_REQUIRED` / 종료: `DEPLOYED`

#### 가설
- Step 7에서 이미 검증된 동일한 push 경로(credential manager 인증)를 사용하면 이번에도 정상적으로 push되고 GitHub Pages가 자동으로 재빌드될 것이다

#### Act
1. `github_token.txt`, `env_settings.txt`, `.env` 등 비밀정보 파일이 없음을 확인(`Get-ChildItem -Force`)하고 추적 여부도 확인(없음)
2. `git diff`에서 token/secret/password 문자열 없음을 확인
3. `git add index.html script.js styles.css CHANGE_REQUEST.md AORR.md MEMORY.md` (개별 파일명 지정, `-A` 미사용)
4. `git commit`(Change Request ID와 9개 항목 요약 포함)
5. `git push origin main`
6. `curl`로 배포 URL 폴링(백그라운드, 최대 200초) 후 M3 토큰 반영 확인

#### 변경 파일
- `index.html`, `script.js`, `styles.css`, `CHANGE_REQUEST.md`, `AORR.md`, `MEMORY.md`

#### Verifier
- `git ls-remote origin HEAD`(사전 인증 확인), `git push`(exit 0), `curl -s -o /dev/null -w "%{http_code}"`로 `/`, `/styles.css`, `/script.js` 3개 경로 HTTP 200 확인, `styles.css` 본문에 `6750a4`(M3 primary) 포함 확인, `script.js` 로컬·배포본 바이트 수 일치(14511) 확인, `index.html`에서 "지렁이 게임 (Snake)", "게임 규칙", `hello@example.com` 텍스트 존재 확인

#### 결과
- 통과. push 직후에는 CDN이 이전 버전(구 팔레트, 8599바이트)을 서빙했으나 약 45초 후 재확인 시 새 버전으로 전환됨

#### exit code
- 0 (push, curl 폴링 모두)

#### 오류 fingerprint
- 없음(초기 CDN 캐시 지연은 오류가 아니라 정상적인 전파 시간)

#### Retry 횟수
- 0(폴링 대기만 있었고 실패로 인한 재시도는 없었음)

#### 다음 Loop
- 없음(이번 Change Request 완료). 다음 사용자 요청 시 새 Change Request로 시작

#### 현재 정상 commit 후보
- **`50b6762`** (신규 마지막 정상 배포 commit)

#### Rollback 기준
- 배포 후 문제가 발견되면 `git revert 50b6762` 또는 `git push` 되돌리기로 대응(사용자 승인 필요, 임의 실행 금지). 기준선은 `1f7bcb0`에서 `50b6762`로 갱신됨

#### 사람 확인 필요 항목
- 375/768/1440px 실제 브라우저 렌더링, 색상 대비, 실제 클릭/터치 조작, 콘솔 오류 확인 — 배포 후 사용자가 직접 확인 권장
- 색상 팔레트·게임명 잠정값 확인
- Roboto 외부 CDN 추가 여부(현재 시스템 폰트로만 대체 적용 중)

### 최종 상태

- **전체 상태: `DEPLOYED`**
- **마지막 정상 배포 commit**: `50b6762`
- **마지막 정상 배포 URL**: `https://hungipark.github.io`
- 모든 Change Item(CR-001~CR-009) `DEPLOYED`
- HITL_REQUIRED: 없음
- 배포 후 권장 확인 사항: 위 "사람 확인 필요 항목" 참고(브라우저 실측, 잠정값 확인)
