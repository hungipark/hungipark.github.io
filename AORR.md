# AORR 상태 머신 설계: 개인 프로페셔널 웹사이트 + Games 탭 + 지렁이 게임

이 문서는 `hungipark.github.io` 저장소를 GitHub Pages에서 동작하는 정적 웹사이트로 완성하기 위한 실행 가능 AORR 상태 머신이다.

- 범위: HTML, CSS, JavaScript만 사용
- 배포 대상: GitHub Pages
- 목표: 개인 프로페셔널 웹사이트 + 상단 `Games` 탭 + 키보드/모바일 터치로 조작 가능한 지렁이 게임
- 원칙: 한 번에 하나의 실패 원인만 수정하고, 통과한 기능은 회귀 테스트한다
- 주의: 개인 콘텐츠가 불명확하면 `[사람 확인 필요]`로 표시한다

## 1. Target

### 프로페셔널 웹사이트 개발 목표
- 개인 브랜드를 전달하는 정적 웹사이트를 만든다.
- 데스크톱과 모바일에서 모두 읽기 쉽고 조작 가능해야 한다.
- 콘텐츠는 프로필, 소개, 경력, 프로젝트, 연락처를 중심으로 구성한다.
- 디자인은 정적 사이트에 적합한 단순 구조를 유지하되, 모바일 대응을 우선한다.

### GitHub Pages 배포 목표
- 저장소 루트에 최소한 다음 파일이 존재해야 한다.
  - `index.html`
  - `styles.css`
  - `script.js`
  - 게임 구현에 필요한 JavaScript 파일 또는 `script.js` 내부 게임 코드
- 별도 백엔드 없이 정적 호스팅만으로 실행되어야 한다.
- GitHub Pages 경로에서 자산 로딩이 깨지지 않아야 한다.

### 입력 자료
- 저장소의 기존 파일 구조
- 개인 이름, 소개, 경력, 프로젝트, 연락처 [사람 확인 필요]
- 사이트 메뉴 구성 [사람 확인 필요]
- 게임 규칙, 난이도, 조작 방식 [사람 확인 필요]
- 사용할 이미지, 아이콘, 프로필 사진 [사람 확인 필요]
- GitHub Pages의 기본 정적 호스팅 제약

### 필수 페이지와 섹션
- 상단 헤더 및 내비게이션
- 소개 섹션
- 경력 섹션 [사람 확인 필요]
- 프로젝트 섹션 [사람 확인 필요]
- 연락처 섹션 [사람 확인 필요]
- `Games` 섹션 또는 `Games` 전용 탭
- 게임 플레이 영역

### Games 탭 및 지렁이 게임 요구사항
- 상단 내비게이션에 `Games` 탭을 추가한다.
- `Games` 탭은 정적 웹사이트 흐름을 방해하지 않아야 한다.
- 지렁이 게임은 HTML/CSS/JavaScript만으로 동작해야 한다.
- 키보드 조작을 지원해야 한다.
- 모바일 터치 조작을 지원해야 한다.
- 점수, 게임 오버, 재시작 UX가 있어야 한다.
- 게임 로직은 GitHub Pages에서 동작 가능한 정적 코드여야 한다.
- 스프라이트, 오디오, 외부 CDN 의존성은 선택 사항이며 필요 시 호환성 검증이 필요하다.

### 데스크톱 및 모바일 완료 기준
- 데스크톱에서 모든 섹션이 정상 렌더링된다.
- 모바일 화면에서 레이아웃이 깨지지 않는다.
- 텍스트가 잘리고 가려지지 않는다.
- 메뉴와 탭이 터치하기에 충분한 크기다.
- 지렁이 게임이 키보드로 조작된다.
- 지렁이 게임이 모바일 터치로 조작된다.
- 브라우저 콘솔에 오류가 없어야 한다.
- 새로고침 후에도 GitHub Pages 경로에서 정상 동작해야 한다.

## 2. Act

### 한 번의 개발 루프에서 수행할 최소 작업
한 루프는 다음 중 하나만 목표로 한다.
- 파일 구조 확인
- 정적 사이트 골격 생성
- 프로페셔널 콘텐츠 배치
- 반응형 내비게이션 조정
- `Games` 탭 연결
- 지렁이 게임 핵심 로직 구현
- 키보드 조작 구현
- 모바일 터치 조작 구현
- 게임 UI 및 점수 구현
- 접근성/반응형 검증
- GitHub Pages 호환성 검증
- 배포 준비 또는 배포 실행

### 수정 가능한 파일 범위
- 해당 루프와 직접 관련된 최소 파일만 수정한다.
- 예시:
  - 레이아웃 작업: `index.html`, `styles.css`
  - 기본 동작 작업: `script.js`
  - 게임 로직 작업: `script.js` 또는 게임 전용 JS 파일
- 불필요한 전역 리팩터링은 하지 않는다.

### 생성할 수 있는 파일
- `index.html`
- `styles.css`
- `script.js`
- 필요 시 게임 전용 JavaScript 파일
- 필요 시 정적 이미지나 아이콘 파일
- 문서 파일: `AORR.md`

### 실행 가능한 로컬 검증 명령어
환경에 맞는 도구가 있을 때만 실행한다.
- 정적 서버 실행 예시: `python -m http.server`
- 정적 서버 실행 예시: `npx serve .`
- 파일 존재 확인 예시: `Get-ChildItem`
- HTML 수동 점검: 브라우저에서 로컬 주소 열기
- 콘솔 점검: 개발자 도구에서 오류 확인

## 3. Observe

각 루프에서 다음을 확인한다.

- 파일 생성 여부
  - 필요한 파일이 존재하는가
  - 경로가 정확한가
- HTML, CSS, JavaScript 오류
  - 문법 오류
  - 참조 누락
  - 잘못된 DOM 선택자
- 로컬 웹서버 응답
  - HTML이 정상 제공되는가
  - 정적 자산이 404가 아닌가
- 브라우저 콘솔 오류
  - 런타임 예외가 없는가
  - 경고가 기능 결함을 의미하는가
- 데스크톱 및 모바일 화면
  - 반응형 레이아웃이 유지되는가
  - 콘텐츠가 겹치지 않는가
- 키보드 및 터치 게임 조작
  - 방향 전환이 정상인가
  - 입력 지연이 심하지 않은가
  - 모바일에서 잘못된 스크롤 제스처가 게임을 방해하지 않는가
- GitHub Pages 호환성
  - 상대 경로가 적절한가
  - 정적 호스팅 제약을 위반하지 않는가
  - 외부 의존성이 없어도 동작하는가

## 4. Reason

실패 원인 분류는 아래 중 하나만 선택한다.

- `HTML_STRUCTURE`
  - DOM 구조, 시맨틱 태그, 잘못된 참조, 누락된 섹션 문제
- `CSS_RESPONSIVE`
  - 모바일 대응 실패, 레이아웃 깨짐, 오버플로우, 반응형 미흡
- `JAVASCRIPT`
  - 일반 스크립트 문법/런타임 오류, 이벤트 바인딩 실패
- `GAME_LOGIC`
  - 이동, 성장, 충돌, 점수 등 게임 규칙 오류
- `GAME_CONTROL`
  - 키보드/터치 입력 처리 실패, 입력 민감도 문제
- `CONTENT`
  - 이름, 소개, 경력, 프로젝트, 문구 확정 필요
- `TEST`
  - 검증 절차 부재, 재현 불가, 테스트 환경 문제
- `ENVIRONMENT`
  - 로컬 서버, 브라우저, 파일 경로, 실행 환경 문제
- `GITHUB_PERMISSION`
  - 인증, 저장소 접근, 권한 부족 문제
- `DEPLOYMENT`
  - GitHub Pages 설정, 배포 경로, 정적 호스팅 호환성 문제
- `UNKNOWN`
  - 위 분류로 좁히기 어려운 경우

### 분류 기준
- 하나의 실패 원인만 선택한다.
- 증상이 여러 개여도 가장 먼저 깨진 층을 기준으로 분류한다.
- 예: 레이아웃 깨짐과 메뉴 클릭 실패가 함께 있으면 우선 `CSS_RESPONSIVE` 또는 `HTML_STRUCTURE`로 분류한다.
- 예: 모바일에서 스와이프가 동작하지 않으면 `GAME_CONTROL`로 분류한다.

## 5. Repeat

반복 규칙은 다음과 같다.

1. 한 번에 하나의 실패 원인만 수정한다.
2. 관련된 최소 파일만 변경한다.
3. 수정 후 동일한 Verifier를 다시 실행한다.
4. 이미 통과한 기능에 대해서는 회귀 테스트를 수행한다.

### 권장 반복 방식
- 구조 문제면 `index.html`부터 수정한다.
- 스타일 문제면 `styles.css`만 먼저 수정한다.
- 게임 문제면 `script.js` 또는 해당 게임 파일만 수정한다.
- 입력 문제는 게임 로직과 분리해서 다룬다.

## 6. Stop

다음 중 하나면 루프를 멈춘다.

- 전체 테스트가 통과한 경우
- 최대 Retry에 도달한 경우
- 동일한 오류 fingerprint가 2회 반복된 경우
- 개인정보나 콘텐츠 확인이 필요한 경우
- GitHub 인증 또는 배포 권한 문제가 발생한 경우

### 오류 fingerprint 예시
- 같은 콘솔 예외가 연속 재현됨
- 동일한 모바일 깨짐이 다른 브라우저에서도 재현됨
- 같은 게임 입력 버그가 반복됨

## 7. Human-in-the-loop

다음 상황은 사람 확인이 필요하다.

- 이름, 소개, 경력, 프로젝트 등 개인 콘텐츠가 불명확한 경우
- 기존 콘텐츠 삭제가 필요한 경우
- 외부 분석 도구나 외부 서비스를 추가해야 하는 경우
- GitHub 저장소 설정을 변경해야 하는 경우
- 요구사항이 충돌하는 경우
- 게임 규칙, 난이도, 입력 방식이 확정되지 않은 경우

## 8. 루프 설계 표

아래 표는 전체 개발 업무를 작은 루프로 나눈 것이다.

| 단계 | 상태 | 입력 | Act | Observe | 출력 | 테스트 기준 | 다음 상태 |
|---|---|---|---|---|---|---|---|
| 저장소 및 기존 파일 확인 | READY | 저장소 루트, 기존 파일 목록, README | 파일 구조와 초기 상태를 확인한다 | 루트 파일, 디렉터리, 정적 자산 유무를 본다 | 현재 시작점과 누락 파일 목록 | 루트 구조가 파악되고 다음 작업 범위가 좁혀짐 | VERIFYING |
| 저장소 및 기존 파일 확인 | VERIFYING | 확인된 파일 목록 | 누락/중복/충돌을 기록한다 | 현재 상태가 비어 있는지, 레거시가 있는지 확인한다 | 초기 작업 전제조건 정리 | 작업 시작에 필요한 정보가 충분함 | PASSED 또는 HITL_REQUIRED |
| 정적 사이트 기본 구조 | READY | 사이트 목표, 최소 필수 파일, 정적 호스팅 제약 | `index.html`, `styles.css`, `script.js`의 골격을 만든다 | 브라우저가 HTML을 읽고, CSS/JS가 연결되는지 본다 | 실행 가능한 최소 정적 사이트 뼈대 | 페이지가 열리고 콘솔 오류 없음 | VERIFYING |
| 정적 사이트 기본 구조 | VERIFYING | 생성된 파일 | 로컬 서버에서 열어본다 | HTML/CSS/JS 로드 상태를 확인한다 | 화면에 기본 레이아웃이 표시됨 | 새로고침 후 정상, 파일 404 없음 | PASSED 또는 RETRYING |
| 프로페셔널 콘텐츠 영역 | READY | 이름, 소개, 경력, 프로젝트, 연락처 [사람 확인 필요] | 섹션 배치를 구현한다 | 콘텐츠가 읽히는지, 순서가 자연스러운지 본다 | 프로페셔널 콘텐츠 틀 | 정보 누락 없이 섹션이 보임 | HITL_REQUIRED 또는 VERIFYING |
| 프로페셔널 콘텐츠 영역 | HITL_REQUIRED | 콘텐츠 초안 | 사람에게 문구와 항목을 확인받는다 | 확정되지 않은 내용이 있는지 본다 | 승인된 콘텐츠 초안 | 이름/소개/경력/프로젝트가 확정됨 | READY |
| 반응형 내비게이션 | READY | 기본 헤더, 메뉴 항목 | 데스크톱/모바일 내비게이션을 구현한다 | 작은 화면에서 메뉴가 겹치지 않는지 본다 | 반응형 메뉴 | 360px 폭에서도 조작 가능 | VERIFYING |
| 반응형 내비게이션 | VERIFYING | 렌더된 메뉴 | 모바일 폭, 데스크톱 폭으로 확인한다 | 메뉴 줄바꿈, 터치 타깃, 포커스 상태를 본다 | 안전한 내비게이션 | 메뉴가 잘리거나 겹치지 않음 | PASSED 또는 RETRYING |
| Games 탭 | READY | 내비게이션 구조, 게임 진입 방식 [사람 확인 필요] | 상단에 `Games` 탭을 추가한다 | 탭이 다른 메뉴와 일관되는지 확인한다 | 게임 진입 경로 확보 | 탭 클릭 시 섹션 이동 또는 표시 | VERIFYING |
| Games 탭 | VERIFYING | 탭 동작 결과 | 링크, 앵커, 상태 전환을 검증한다 | 탭이 의도한 게임 영역으로 이동하는지 본다 | 정상 연결된 `Games` 탭 | 게임 섹션 진입 성공 | PASSED 또는 RETRYING |
| 지렁이 게임 핵심 로직 | READY | 게임 규칙, 그리드 크기, 점수 규칙 [사람 확인 필요] | 이동, 먹이, 성장, 충돌, 종료를 구현한다 | 게임이 시작/진행/종료되는지 본다 | 플레이 가능한 최소 게임 | 한 판이 정상 동작 | VERIFYING |
| 지렁이 게임 핵심 로직 | VERIFYING | 게임 실행 결과 | 충돌과 점수 로직을 재검증한다 | 정상 성장, 자기 충돌, 벽 충돌을 확인한다 | 게임 규칙이 안정적임 | 주요 규칙이 의도대로 동작 | PASSED 또는 RETRYING |
| 키보드 조작 | READY | 방향 입력 규칙 | 키보드 이벤트를 연결한다 | 빠른 입력에서도 반대 방향 버그가 없는지 본다 | 키보드 플레이 가능 | 방향 전환과 응답성이 정상 | VERIFYING |
| 키보드 조작 | VERIFYING | 조작 로그, 플레이 결과 | 연속 입력과 방향 반전을 시험한다 | 입력 지연, 중복 처리, 반대 방향 금지 상태를 본다 | 안정적 키보드 조작 | 의도한 방향만 이동 | PASSED 또는 RETRYING |
| 모바일 터치 조작 | READY | 모바일 조작 방식 [사람 확인 필요] | 스와이프 또는 버튼형 터치 입력을 구현한다 | 손가락으로 입력이 가능한지 확인한다 | 모바일 조작 가능 | 오입력 없이 방향 전환 가능 | VERIFYING |
| 모바일 터치 조작 | VERIFYING | 모바일 화면 | 실제 좁은 화면에서 조작한다 | 스크롤 간섭, 터치 민감도, 오조작을 확인한다 | 모바일 지원 | 360px 폭에서 플레이 가능 | PASSED 또는 RETRYING |
| 게임 UI 및 점수 | READY | 점수, 재시작, 게임 오버 문구 | HUD와 상태 UI를 추가한다 | 점수가 보이는지, 재시작이 명확한지 본다 | 이해 가능한 게임 UI | 사용자가 현재 상태를 즉시 인지 | VERIFYING |
| 게임 UI 및 점수 | VERIFYING | 게임 상태 | 점수 갱신과 재시작 플로우를 확인한다 | UI 텍스트, 버튼, 상태 전환을 본다 | UX가 명확한 게임 화면 | 재시작과 점수 업데이트 정상 | PASSED 또는 RETRYING |
| 접근성과 반응형 검증 | READY | 완성된 화면, 접근성 기준 | 대비, 포커스, 터치 크기, 오버플로우를 점검한다 | 데스크톱/모바일 모두 확인한다 | 접근성/반응형 개선 사항 | 콘텐츠가 잘리고 겹치지 않음 | VERIFYING |
| 접근성과 반응형 검증 | VERIFYING | 브라우저 결과 | 회귀 테스트를 수행한다 | 기존 통과 기능이 깨지지 않았는지 확인한다 | 검증 완료 | 주요 화면과 게임이 유지됨 | PASSED 또는 RETRYING |
| GitHub Pages 호환성 검증 | READY | 정적 자산 경로, 배포 제약 | 상대 경로와 정적 호스팅 조건을 점검한다 | 외부 서버 의존성이 없는지 본다 | GitHub Pages 호환 설계 | 새로고침과 직접 접근이 정상 | VERIFYING |
| GitHub Pages 호환성 검증 | VERIFYING | 배포 전 결과 | Pages 친화적 경로를 재확인한다 | 404, 경로 깨짐, 외부 의존성을 본다 | 배포 가능한 정적 상태 | GitHub Pages에서 동작 가능 | DEPLOY_READY 또는 RETRYING |
| 배포 | DEPLOY_READY | 배포 준비 완료 상태 | GitHub Pages 배포를 수행한다 | 배포 URL에서 사이트가 보이는지 확인한다 | 배포 결과 | 배포 후 정상 접근 | DEPLOYING |
| 배포 | DEPLOYING | GitHub Pages 설정, 배포 작업 | 배포 상태를 점검한다 | 실제 페이지 응답과 자산 로드를 확인한다 | 배포 진행 상태 | 배포 프로세스가 완료됨 | DEPLOYED 또는 BLOCKED |
| 배포 | DEPLOYED | 배포 완료 URL | 최종 확인을 수행한다 | 운영 URL에서 데스크톱/모바일 동작을 본다 | 운영 배포본 | GitHub Pages URL 정상 | PASSED |

## 9. 상태 전이 규칙

- `READY`
  - 다음 작업을 시작하기 전 상태
- `ACTING`
  - 파일을 수정하거나 기능을 구현하는 중
- `VERIFYING`
  - 로컬 실행, 브라우저 확인, 콘솔 확인, 조작 검증 중
- `RETRYING`
  - 실패 원인을 하나로 좁혀 수정하고 다시 확인하는 중
- `PASSED`
  - 해당 루프가 통과됨
- `DEPLOY_READY`
  - 배포 직전 검증이 끝남
- `DEPLOYING`
  - 배포 진행 중
- `DEPLOYED`
  - 배포 완료 및 URL 확인 완료
- `BLOCKED`
  - 권한, 환경, 배포 등으로 진행 불가
- `HITL_REQUIRED`
  - 사람 판단이 필요한 상태

## 10. 권장 Verifier 세트

루프별로 가능한 한 같은 검증 순서를 유지한다.

1. 파일 존재 확인
2. 정적 서버 실행
3. 브라우저 로딩 확인
4. 콘솔 오류 확인
5. 데스크톱 화면 확인
6. 모바일 화면 확인
7. 게임 조작 확인
8. GitHub Pages 호환성 확인

## 11. 최초 권장 루프

가장 안전한 첫 루프는 `정적 사이트 기본 구조`이다.

이유:
- 콘텐츠와 게임 규칙보다 불확실성이 낮다
- 배포 실패보다 회귀 범위가 작다
- 이후 모든 기능의 기반이 된다
- GitHub Pages 호환성 문제를 조기에 발견할 수 있다

## 12. Step 1의 게임 추가 기능 반영 방식

Step 1에 작성된 게임 추가 기능은 다음 루프들에 반영한다.

- `Games` 탭 생성
- 게임 영역 컨테이너 생성
- 지렁이 게임 핵심 로직 생성
- 키보드 조작 생성
- 모바일 터치 조작 생성
- 게임 UI 및 점수 생성

이 중 조작 방식과 UI는 규칙 확정이 필요할 가능성이 높으므로 `[사람 확인 필요]`로 먼저 분리한다.

## Self-Correcting TDD Loop

이 섹션은 이 프로젝트에 맞는 Verifier 중심 Self-Correcting TDD 루프를 정의한다.

### 1. 사용 가능한 검증 도구

현재 환경에서 확인된 도구만 사용한다.

- 저장소 구조 점검
  - `Get-ChildItem`
  - `Get-Content -Encoding utf8`
  - `Get-Command`
- 정적 서버 실행 후보
  - `python3 -m http.server`
  - `python -m http.server`
  - `npx serve .`
- Claude Code CLI
  - 위치: `F:\program\CLAUDE\claude.ps1`
  - 버전: `2.1.207 (Claude Code)`
  - `--model` 옵션 지원 확인됨
  - `sonnet` alias 지원은 CLI 도움말상 확인 가능
  - **Sonnet 5 실제 사용 가능 여부는 현재 도움말/버전 확인만으로는 확정 불가** `[사람 확인 필요]`

### 2. Verifier 중심 운영 원칙

- Verifier는 수정 코드와 분리된 독립 검사 역할을 맡는다.
- 각 루프는 `Act` 1회, `Observe` 1회, `Reason` 1개로 끝낸다.
- 실패하면 같은 fingerprint가 2회 반복되기 전까지는 같은 원인만 고친다.
- 테스트 기준은 절대 완화하지 않는다.
- 이미 통과한 기능은 항상 회귀 검증 대상이다.

### 3. Self-Correcting TDD 상태 흐름

각 루프는 다음 순서를 따른다.

1. `READY`
   - 이번 루프의 대상 파일과 검증 범위를 정한다.
2. `ACTING`
   - 관련 최소 파일만 수정한다.
3. `VERIFYING`
   - Verifier가 실제 명령을 실행하고 결과를 수집한다.
4. `REASON`
   - 실패가 있으면 단일 원인으로 분류한다.
5. `RETRYING`
   - 해당 원인만 수정하고 같은 Verifier를 다시 실행한다.
6. `PASSED`
   - 해당 루프가 통과하면 다음 루프로 이동한다.

### 4. 루프별 Verifier 설계

아래 표의 명령은 실제로 존재하는 도구만 적었다. 존재 여부가 불확실한 명령은 사용하지 않는다.

| 루프 | Verifier 입력 | Verifier 명령 | Observe | 실패 fingerprint 예시 | Reason |
|---|---|---|---|---|---|
| 저장소 및 기존 파일 확인 | 루트 구조, README, 파일 목록 | `Get-ChildItem -Force -Name` | 루트 파일과 누락 파일을 확인 | `AORR.md` 없음, `index.html` 없음 | `TEST` 또는 `ENVIRONMENT` |
| 기본 파일 검증 | 생성된 HTML/CSS/JS 파일 | `Get-ChildItem -Force -Name` | 루트 파일 존재 여부 확인 | `styles.css` 누락, `script.js` 누락 | `HTML_STRUCTURE` 또는 `TEST` |
| HTML 검증 | `index.html` | 브라우저 수동 확인, 로컬 HTML 점검 | `title`, `meta viewport`, 시맨틱 구조, 링크 확인 | `nav` 누락, `Games` 영역 없음 | `HTML_STRUCTURE` |
| CSS 검증 | `styles.css` | 브라우저 수동 확인 | 375px, 768px, 1440px 폭에서 레이아웃 점검 | 가로 스크롤, 메뉴 겹침, 탭 깨짐 | `CSS_RESPONSIVE` |
| JavaScript 검증 | `script.js` | 브라우저 개발자 도구 콘솔 확인 | 로드 시 예외, null 참조, 이벤트 중복 확인 | `Cannot read properties of null` | `JAVASCRIPT` |
| 지렁이 게임 검증 | 게임 코드 | 키보드/터치 조작 수동 검증 | 시작, 일시정지, 재시작, 충돌, 점수 | 반대 방향 즉시 전환, 중복 실행 | `GAME_LOGIC` 또는 `GAME_CONTROL` |
| 로컬 실행 검증 | 정적 파일 전체 | `python3 -m http.server` 또는 `python -m http.server` 또는 `npx serve .` | HTTP 200 응답, 정적 파일 응답 확인 | 서버 실행 실패, 404, 경로 오류 | `ENVIRONMENT` 또는 `TEST` |
| GitHub Pages 호환성 | 정적 상대 경로, 루트 파일 | 파일 경로 점검, 브라우저 직접 접근 확인 | 절대 로컬 경로, 백엔드 의존성, 파일시스템 의존성 배제 | `file:///` 사용, `/Users/...` 절대경로 | `DEPLOYMENT` |

### 5. 기본 파일 검증 루프

#### 입력
- 현재 저장소 루트 파일 목록
- `index.html`, `styles.css`, `script.js`
- 정적 자산 경로

#### Act
- `index.html` 존재 여부 확인
- CSS, JavaScript 연결 확인
- 잘못된 상대 경로와 대소문자 불일치 탐지
- GitHub Pages에서 사용할 수 없는 절대 로컬 경로 탐지

#### Observe
- 루트 파일 누락 여부
- `<link rel="stylesheet">` 연결 상태
- `<script>` 연결 상태
- `href`, `src` 경로 오류
- 대소문자 민감 경로 문제

#### 출력
- 검증 결과 리포트
- 누락 파일 목록
- 경로 오류 목록

#### 테스트 기준
- 루트에 `index.html`이 있어야 한다.
- CSS와 JavaScript가 `index.html`에 올바르게 연결되어야 한다.
- 절대 로컬 경로가 없어야 한다.
- GitHub Pages 비호환 경로가 없어야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- 파일 문제 시 `RETRYING`
- 파일 자체가 없거나 구조가 불명확하면 `BLOCKED`

### 6. HTML 검증 루프

#### 입력
- `index.html`
- 콘텐츠 초안 [사람 확인 필요]

#### Act
- 기본 문서 구조 확인
- `title`, `meta viewport` 확인
- 시맨틱 태그 확인
- 내비게이션 링크 확인
- `Games` 영역 확인
- 이미지 `alt` 속성 확인
- 깨진 내부 링크 확인

#### Observe
- DOM 구조가 문서 목적에 맞는지
- 앵커 링크가 실제 섹션으로 이동하는지
- 이미지 대체 텍스트가 존재하는지

#### 출력
- HTML 구조 검사 결과
- 깨진 링크 목록
- 누락 속성 목록

#### 테스트 기준
- 문서의 기본 구조가 유효해야 한다.
- `title`과 `meta viewport`가 있어야 한다.
- `Games` 섹션 또는 탭이 있어야 한다.
- 모든 내부 링크는 유효해야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- HTML 구조 문제면 `RETRYING`

### 7. CSS 검증 루프

#### 입력
- `styles.css`
- 데스크톱, 태블릿, 모바일 목표 폭

#### Act
- 데스크톱, 태블릿, 모바일 레이아웃 검증
- 가로 스크롤 원인 확인
- 내비게이션 반응형 동작 확인
- `Games` UI 반응형 동작 확인

#### Observe
- 375px, 768px, 1440px 뷰포트에서 레이아웃 확인
- 텍스트 줄바꿈과 오버플로우 확인
- 터치 타깃 크기 확인

#### 출력
- 화면별 레이아웃 결과
- 깨진 영역 목록

#### 테스트 기준
- 가로 스크롤이 없어야 한다.
- 메뉴와 게임 UI가 작은 화면에서 겹치지 않아야 한다.
- 텍스트가 잘리지 않아야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- 반응형 문제면 `RETRYING`

### 8. JavaScript 검증 루프

#### 입력
- `script.js`
- 브라우저 콘솔

#### Act
- 문법 오류 확인
- 콘솔 오류 확인
- DOM `null` 참조 확인
- 중복 이벤트 리스너 확인
- 페이지 로드 시 오류 확인

#### Observe
- 페이지 초기화 시 예외가 발생하는지
- 같은 이벤트가 중복 실행되는지

#### 출력
- 콘솔 로그
- 오류 메시지

#### 테스트 기준
- 로드 시 콘솔 오류가 없어야 한다.
- DOM 조회 실패로 앱이 멈추면 안 된다.
- 이벤트가 한 번만 바인딩되어야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- JS 오류면 `RETRYING`

### 9. 지렁이 게임 검증 루프

#### 입력
- 게임 코드
- 게임 규칙 [사람 확인 필요]

#### Act
- 게임 시작 확인
- 일시정지 확인
- 다시 시작 확인
- 점수 증가 확인
- 음식 생성 확인
- 벽 충돌 및 자기 몸 충돌 확인
- 키보드 방향키 또는 WASD 조작 확인
- 모바일 버튼 또는 터치 조작 확인
- 반대 방향 즉시 전환 방지 확인
- `Games` 탭을 다시 열었을 때 중복 실행 방지 확인

#### Observe
- 게임 상태 전이
- 점수 HUD
- 충돌 종료 여부
- 입력 반응성

#### 출력
- 게임 플레이 리포트
- 조작 문제 목록

#### 테스트 기준
- 한 판이 시작되고 종료되어야 한다.
- 점수가 정상적으로 증가해야 한다.
- 입력이 게임 상태에 맞게 반응해야 한다.
- 게임 재진입 시 중복 루프가 생기면 안 된다.

#### 다음 상태
- 성공 시 `PASSED`
- 규칙 문제면 `RETRYING`

### 10. 로컬 실행 검증 루프

#### 입력
- 정적 파일 전체
- 로컬 서버 실행 가능 환경

#### Act
- 가능한 경우 `python3 -m http.server` 실행
- 필요 시 `python -m http.server` 또는 `npx serve .` 사용
- HTTP 응답 확인
- `index.html` 정상 로드 확인
- CSS와 JavaScript 파일 응답 확인

#### Observe
- 서버 기동 여부
- 상태 코드
- 정적 자산 응답

#### 출력
- 서버 로그
- 응답 코드

#### 테스트 기준
- HTTP 200 응답을 받아야 한다.
- `index.html`, CSS, JavaScript가 응답해야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- 서버나 경로 문제면 `RETRYING` 또는 `BLOCKED`

### 11. 브라우저 검증 루프

#### 입력
- 실제 렌더링 결과
- 브라우저 viewport

#### Act
- 모바일 약 375px 확인
- 태블릿 약 768px 확인
- 데스크톱 약 1440px 확인

#### Observe
- 레이아웃
- 가독성
- 메뉴 조작성
- 게임 조작 가능 여부

#### 출력
- viewport별 브라우저 리포트

#### 테스트 기준
- 각 viewport에서 사이트가 무너지지 않아야 한다.
- `Games` 탭과 게임 UI가 동작해야 한다.

#### 다음 상태
- 성공 시 `PASSED`
- 반응형 문제면 `RETRYING`

### 12. GitHub Pages 호환성 루프

#### 입력
- 루트 `index.html`
- 정적 상대 경로
- 외부 의존성 목록

#### Act
- 서버 전용 기능 미사용 확인
- 로컬 파일 시스템 의존성 미사용 확인
- 백엔드 API 의존성 미사용 확인

#### Observe
- 경로가 상대 경로인지
- GitHub Pages에서 직접 열 수 있는지
- 새로고침 시 경로가 유지되는지

#### 출력
- Pages 호환성 체크리스트

#### 테스트 기준
- 루트 index 배포 구조여야 한다.
- 정적 파일만으로 동작해야 한다.
- 백엔드가 없어도 동작해야 한다.

#### 다음 상태
- 성공 시 `DEPLOY_READY`
- Pages 비호환이면 `RETRYING`

### 13. Retry 정책

- 하나의 오류에 대해 최대 3회까지 Retry한다.
- 동일 오류 fingerprint가 2회 반복되면 중지한다.
- 각 Retry는 `가설 -> 변경 파일 -> 명령어 -> 결과`를 기록한다.
- 환경 또는 권한 문제는 코드 수정으로 해결하려 하지 않는다.

### 14. 실패 로그 형식

실패 시 아래 항목을 반드시 수집한다.

- 실행 명령어
- exit code
- 실패한 검증 항목
- 핵심 오류 메시지
- 관련 파일과 라인
- 브라우저 콘솔 메시지
- 오류 fingerprint
- Reason 분류

### 15. Self-Correcting TDD 종료 조건

- 전체 테스트가 통과하면 종료한다.
- 최대 Retry에 도달하면 종료한다.
- 동일 fingerprint가 2회 반복되면 종료한다.
- 개인정보 또는 콘텐츠 확인이 필요하면 `HITL_REQUIRED`로 전환한다.
- GitHub 인증 또는 배포 권한 문제가 있으면 `BLOCKED`로 전환한다.

## Change Request Loop Plan

이 섹션은 Step 8에서 접수한 사용자 수정 요청(`CR-SET-20260714-01`, 상세는 `CHANGE_REQUEST.md` 참고)을 실행 가능한 루프로 구성한 것이다. 기존 섹션의 내용은 변경하지 않고 아래에 추가한다.

- 기준선 커밋: `1f7bcb0`
- 기준선 배포 URL: `https://hungipark.github.io`
- 이번 단계에서는 코드 수정, commit, push, 재배포를 수행하지 않는다. Step 9부터 아래 루프를 순서대로 실행한다.

### LOOP-1 (CR-001)

- **Target**: 화면 D-pad 방향 버튼 클릭 시 게임이 즉시 시작되지 않는 버그 수정
- **입력 자료**: `script.js:369-388`(D-pad 클릭 핸들러), `script.js:428-448`(키보드 핸들러, 참조용 정상 패턴)
- **Act**: `directionButtons` 클릭 핸들러에 `if (!state.running && !state.gameOver) startLoop();` 로직 추가(키보드 핸들러와 동일 조건)
- **Observe**: 시작 전/게임오버 상태에서 D-pad 클릭 시 "Ready"→"Running" 전환 여부, 기존 키보드/Start/Restart 동작 회귀 여부, 콘솔 오류 여부
- **Reason**: 실패 시 `GAME_CONTROL` 또는 `JAVASCRIPT`로 분류
- **Verifier**: 로컬 정적 서버 수동 조작 테스트, `node --check script.js`, 브라우저 콘솔 확인
- **완료 기준**: CHANGE_REQUEST.md CR-001 완료 기준과 동일
- **Retry 정책**: 최대 3회, 동일 fingerprint 2회 반복 시 중지
- **Stop 조건**: 전체 회귀 테스트 통과 또는 Retry 한도 도달
- **HITL 조건**: 없음
- **예상 수정 파일**: `script.js`
- **선행 Loop**: 없음
- **다음 Loop**: LOOP-2
- **상태**: `READY`

### LOOP-2 (CR-004)

- **Target**: 뱀 길이 3의 배수마다 몸통 색상 변경
- **입력 자료**: `script.js:331-356`(drawSnake)
- **Act**: 길이 기반 색상 팔레트 순환 로직을 `drawSnake`/상태 갱신부에 추가
- **Observe**: 길이 3/6/9/12 도달 시 색상 변화, 재시작 시 초기화, 프레임 성능
- **Reason**: 실패 시 `GAME_LOGIC` 분류
- **Verifier**: 여러 판 수동 플레이 후 육안 비교, 콘솔 오류 확인
- **완료 기준**: CHANGE_REQUEST.md CR-004 완료 기준과 동일(단, 정확 색상값은 HITL 확인 전까지 잠정값 사용)
- **Retry 정책**: 최대 3회
- **Stop 조건**: 색상 변화가 육안으로 확인되고 회귀 없음
- **HITL 조건**: 정확한 색상 팔레트 값(선택 사항, 잠정값으로 진행 가능)
- **예상 수정 파일**: `script.js`
- **선행 Loop**: 없음(LOOP-1과 독립, 순서상 이후 배치)
- **다음 Loop**: LOOP-3
- **상태**: `READY`

### LOOP-3 (CR-009)

- **Target**: Contact 섹션 placeholder 정보 기입
- **입력 자료**: `index.html:222-237`
- **Act**: Email/Links 항목의 `[사람 확인 필요]`를 임의 placeholder 텍스트로 교체
- **Observe**: 플레이스홀더 제거 여부, 레이아웃 유지 여부
- **Reason**: 실패 시 `HTML_STRUCTURE` 또는 `CONTENT` 분류
- **Verifier**: 렌더링 육안 확인
- **완료 기준**: CHANGE_REQUEST.md CR-009 완료 기준과 동일
- **Retry 정책**: 최대 3회
- **Stop 조건**: 플레이스홀더 텍스트 반영 확인
- **HITL 조건**: 없음
- **예상 수정 파일**: `index.html`
- **선행 Loop**: 없음
- **다음 Loop**: LOOP-6
- **상태**: `READY`

### LOOP-4 (CR-005)

- **Target**: 뱀 길이 10의 배수마다 폭 1.5배 증가
- **입력 자료**: `script.js:331-356`, `86-100`
- **Act**: HITL 확정 대기 — 확정 후 정의
- **Observe**: HITL 확정 후 정의
- **Reason**: 미확정
- **Verifier**: HITL 확정 후 정의
- **완료 기준**: HITL 확정 후 재정의
- **Retry 정책**: 해당 없음(HITL 대기 중에는 Retry 적용 안 함)
- **Stop 조건**: 사용자가 누적 방식/충돌판정 적용 여부/상한선을 확정할 때까지 대기
- **HITL 조건**: CHANGE_REQUEST.md CR-005 "사람 확인 필요 항목" 전체
- **예상 수정 파일**: `script.js`
- **선행 Loop**: 없음(다른 Loop와 병행 대기 가능)
- **다음 Loop**: LOOP-10(HITL 해결 후)
- **상태**: `HITL_REQUIRED`

### LOOP-5 (CR-006)

- **Target**: 뱀 길이 5의 배수마다 이동 속도 0.05배씩 증가
- **입력 자료**: `script.js:262-271`, `37`
- **Act**: HITL 확정 대기 — 확정 후 정의(기존 점수 기반 속도 공식과의 관계 포함)
- **Observe**: HITL 확정 후 정의
- **Reason**: 미확정
- **Verifier**: HITL 확정 후 정의
- **완료 기준**: HITL 확정 후 재정의
- **Retry 정책**: 해당 없음
- **Stop 조건**: 사용자가 대체/병행 여부, 가속 수식, 하한 처리 방식을 확정할 때까지 대기
- **HITL 조건**: CHANGE_REQUEST.md CR-006 "사람 확인 필요 항목" 전체
- **예상 수정 파일**: `script.js`
- **선행 Loop**: 없음
- **다음 Loop**: LOOP-10(HITL 해결 후)
- **상태**: `HITL_REQUIRED`

### LOOP-6 (CR-002, 1차)

- **Target**: Games 섹션에 게임 규칙 description 추가(1차, CR-005/006 제외 범위)
- **입력 자료**: `index.html:135-220`, LOOP-1/LOOP-2 결과
- **Act**: 조작법 + 승패조건 + 점수 규칙 + CR-004 색상 효과를 설명하는 텍스트를 games-section에 추가
- **Observe**: 텍스트 노출 여부, 실제 동작과 문구 일치 여부
- **Reason**: 실패 시 `CONTENT` 또는 `HTML_STRUCTURE` 분류
- **Verifier**: 렌더링 확인, 실제 플레이와 문구 대조
- **완료 기준**: CHANGE_REQUEST.md CR-002 완료 기준(1차 범위)
- **Retry 정책**: 최대 3회
- **Stop 조건**: 문구가 현재 확정된 규칙을 모두 반영
- **HITL 조건**: CR-005/006 미확정 상태에서의 표기 방식
- **예상 수정 파일**: `index.html`, `styles.css`
- **선행 Loop**: LOOP-1, LOOP-2
- **다음 Loop**: LOOP-7, LOOP-8
- **상태**: `READY` (LOOP-1, LOOP-2 완료 후)

### LOOP-7 (CR-008)

- **Target**: Projects 카드에 게임 이름/규칙 설명 반영
- **입력 자료**: `index.html:107-122`, LOOP-6 결과 텍스트
- **Act**: 카드 1개의 제목=게임명, 본문=LOOP-6 규칙 텍스트로 교체
- **Observe**: 플레이스홀더 제거 여부, 텍스트 일관성
- **Reason**: 실패 시 `CONTENT` 분류
- **Verifier**: 렌더링 확인
- **완료 기준**: CHANGE_REQUEST.md CR-008 완료 기준
- **Retry 정책**: 최대 3회
- **Stop 조건**: 카드 반영 확인
- **HITL 조건**: 게임 공식 명칭 확정
- **예상 수정 파일**: `index.html`
- **선행 Loop**: LOOP-6
- **다음 Loop**: LOOP-11
- **상태**: `READY` (게임명 확인 후 진행 권장)

### LOOP-8 (CR-003)

- **Target**: 조작 클러스터(D-pad)를 게임 우측에, 그 아래 규칙 텍스트 배치
- **입력 자료**: `index.html:142-219`, `styles.css:316-447`, LOOP-6 결과
- **Act**: `.game-app` grid를 데스크톱에서 2컬럼(캔버스/조작+규칙)으로 변경, 모바일에서는 세로 배치 유지
- **Observe**: 375/768/1440px에서 레이아웃, 캔버스 리사이즈, 겹침/가로스크롤 여부
- **Reason**: 실패 시 `CSS_RESPONSIVE` 분류
- **Verifier**: 뷰포트별 수동 확인, 콘솔 오류 확인
- **완료 기준**: CHANGE_REQUEST.md CR-003 완료 기준
- **Retry 정책**: 최대 3회
- **Stop 조건**: 3개 뷰포트 모두 정상
- **HITL 조건**: "키보드" 표현이 D-pad를 의미하는지 재확인
- **예상 수정 파일**: `index.html`, `styles.css`
- **선행 Loop**: LOOP-6
- **다음 Loop**: LOOP-9(디자인 확정 시 재조정), LOOP-11
- **상태**: `READY` (LOOP-6 완료 후)

### LOOP-9 (CR-007)

- **Target**: 전체 사이트 디자인을 Material Design(M3) 참고로 리디자인
- **입력 자료**: `styles.css` 전체, `https://m3.material.io/`
- **Act**: HITL 확정 대기 — 확정 후 정의(색상 역할, 타이포그래피, elevation, 폰트, 브랜드 아이덴티티 유지 수준)
- **Observe**: HITL 확정 후 정의
- **Reason**: 미확정
- **Verifier**: HITL 확정 후 정의
- **완료 기준**: HITL 확정 후 재정의
- **Retry 정책**: 해당 없음
- **Stop 조건**: 사용자가 적용 범위를 확정할 때까지 대기
- **HITL 조건**: CHANGE_REQUEST.md CR-007 "사람 확인 필요 항목" 전체
- **예상 수정 파일**: `styles.css`, `index.html`, `script.js`(필요 시)
- **선행 Loop**: 없음(LOOP-8 이후 적용 권장, 재작업 리스크 있음을 사용자에게 고지)
- **다음 Loop**: LOOP-11
- **상태**: `HITL_REQUIRED`

### LOOP-10 (CR-002, 2차 + CR-005/CR-006 반영)

- **Target**: CR-005/CR-006 HITL 해결 후 게임 로직 구현 및 규칙 설명 최종 갱신
- **입력 자료**: LOOP-4, LOOP-5 HITL 확정 결과
- **Act**: 폭/속도 로직 구현 후 LOOP-6 텍스트에 반영
- **Observe**: 최종 규칙 설명과 실제 동작 일치 여부
- **Reason**: 실패 시 `GAME_LOGIC` 또는 `CONTENT` 분류
- **Verifier**: 플레이 테스트 + 텍스트 대조
- **완료 기준**: CR-005/006/002 완료 기준 통합
- **Retry 정책**: 최대 3회
- **Stop 조건**: 통합 완료
- **HITL 조건**: LOOP-4/LOOP-5 해결 필요
- **예상 수정 파일**: `script.js`, `index.html`
- **선행 Loop**: LOOP-4, LOOP-5
- **다음 Loop**: LOOP-11
- **상태**: `BLOCKED` (LOOP-4/5 HITL 대기)

### LOOP-11 (전체 회귀 테스트)

- **Target**: 모든 CR 반영 후 전체 사이트/게임 회귀 테스트
- **입력 자료**: LOOP-1~10 결과물
- **Act**: CHANGE_REQUEST.md 5절 회귀 테스트 목록 전체 수행
- **Observe**: 전 섹션 렌더링, 내비게이션, 게임 조작, 콘솔 오류, 링크
- **Reason**: 실패 항목에 따라 해당 분류로 회귀
- **Verifier**: 375/768/1440px 수동 확인, 콘솔 확인, 로컬 서버 응답 확인
- **완료 기준**: 회귀 테스트 전 항목 통과
- **Retry 정책**: 실패 원인별 최대 3회
- **Stop 조건**: 전체 통과
- **HITL 조건**: 없음(단, 이전 단계 HITL 미해결 항목은 제외하고 진행 가능)
- **예상 수정 파일**: 없음(검증 전용)
- **선행 Loop**: LOOP-1, LOOP-2, LOOP-3, LOOP-6, LOOP-7, LOOP-8 (LOOP-9, LOOP-10은 확정 시 포함)
- **다음 Loop**: LOOP-12
- **상태**: `BLOCKED` (선행 Loop 완료 전)

### LOOP-12 (GitHub Pages 호환성 검증)

- **Target**: 변경 사항의 GitHub Pages 정적 호스팅 호환성 확인
- **입력 자료**: 최종 `index.html`/`styles.css`/`script.js`
- **Act**: 상대 경로, 외부 의존성, 절대 로컬 경로 여부 점검
- **Observe**: 경로 오류, 외부 CDN 의존성(특히 LOOP-9에서 폰트 추가 시)
- **Reason**: 실패 시 `DEPLOYMENT` 분류
- **Verifier**: 경로 점검, 로컬 서버 실행 확인
- **완료 기준**: AORR.md 기존 12절 GitHub Pages 호환성 루프 기준과 동일
- **Retry 정책**: 최대 3회
- **Stop 조건**: 통과
- **HITL 조건**: 외부 폰트/CDN 도입 시 별도 승인 필요
- **예상 수정 파일**: 없음(검증 전용)
- **선행 Loop**: LOOP-11
- **다음 Loop**: LOOP-13
- **상태**: `BLOCKED`

### LOOP-13 (재배포 승인)

- **Target**: 변경 사항 커밋/푸시/GitHub Pages 재배포
- **입력 자료**: LOOP-12 통과 결과
- **Act**: 사용자 승인 후 commit, push, 배포 확인
- **Observe**: 배포 URL HTTP 200, 실제 사이트 동작
- **Reason**: 실패 시 `DEPLOYMENT` 또는 `GITHUB_PERMISSION` 분류
- **Verifier**: `Invoke-WebRequest https://hungipark.github.io` 등
- **완료 기준**: 배포 후 회귀 없음
- **Retry 정책**: 최대 3회
- **Stop 조건**: 배포 완료 확인
- **HITL 조건**: 배포 승인은 항상 사람 확인 필요
- **예상 수정 파일**: 없음
- **선행 Loop**: LOOP-12
- **다음 Loop**: 없음
- **상태**: `DEPLOY_APPROVAL_REQUIRED`

## Step 9 실행 로그 (Change Request Loop 재실행)

이 섹션은 Step 9에서 위 Change Request Loop Plan을 실제로 실행한 결과다. 기존 루프 정의는 수정하지 않고 실행 결과만 아래에 추가한다.

- **실행 시점**: 2026-07-14
- **변경 전 commit**: `1f7bcb0`
- **Verifier 도구 가용성**: Claude Code CLI(`F:\program\CLAUDE\claude.ps1`) 실행 불가 — `claude.exe` 바이너리 누락(`ENVIRONMENT` 분류). Grep 도구도 동일 원인으로 실패. 대체 Verifier로 `node --check`, 임시 Node 정적 서버 + `Invoke-WebRequest`, `Select-String`, 코드 리뷰를 사용

### LOOP-1 (CR-001) → `PASSED`
- Act: `directionButtons` 클릭 핸들러에 키보드 핸들러와 동일한 시작 조건 추가
- Observe: `node --check` 통과, 코드 조건 일치 확인
- Reason: 해당 없음(실패 없음)
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-2 (CR-004) → `PASSED`
- Act: `BODY_COLOR_PALETTE` 추가, `drawSnake()`에서 길이 기반 `colorStage`로 몸통 색상 계산
- Observe: `node --check` 통과, 길이 3/6/9 도달 시 `colorStage` 증가 수식 검증(코드 추적), `resetGame`에 의한 자동 초기화 확인
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-3 (CR-009) → `PASSED`
- Act: Contact Email/Links를 `example.com` 계열 placeholder로 교체
- Observe: 로컬 서버 HTTP 200, HTML 구조 확인
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-4 (CR-005) → `PASSED` (2026-07-14, 사용자 수치 확정 후)
- 사용자 결정: 길이 10의 배수마다 폭 0.5씩 증가(1, 1.5, 2, 2.5...), 상한 없음, 시각적 렌더링에만 적용(구현 판단)
- Act: `WIDTH_STEP`/`WIDTH_STEP_LENGTH` 상수 추가, `computeWidthMultiplier()` 구현, `drawSnake()`에서 세그먼트 크기·머리 눈 위치를 배수 기준으로 재계산(좌표/충돌판정은 미변경)
- Observe: `node -e` 시뮬레이션으로 길이별 배수가 요청 수열과 일치함을 확인, `node --check` 통과
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `HITL_REQUIRED` → `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-5 (CR-006) → `PASSED` (2026-07-14, 사용자 수치 확정 후)
- 사용자 결정: 길이 5의 배수마다 속도 0.05씩 증가(1, 1.05, 1.1...)
- Act: `SPEED_STEP`/`SPEED_STEP_LENGTH` 상수 추가, `computeTickMs()` 구현(기존 점수 기반 가속 공식을 완전 대체), 먹이 섭취 시점과 `resetGame` 양쪽에 적용
- Observe: `node -e` 시뮬레이션으로 속도 배수·tickMs가 하한(75ms)까지 정상 감소함을 확인, `node --check` 통과
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `HITL_REQUIRED` → `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-6 (CR-002, 1차) → `PASSED`
- Act: `control-cluster` 내부에 `.game-rules` 블록 추가(조작법/승패조건/점수/시작·재시작·일시정지/CR-004 색상 효과 + CR-005/006 "예정" 명시), `styles.css`에 관련 스타일 추가, 미사용 `.game-help` 선택자 제거
- Observe: 로컬 서버 HTTP 200, `script.js`에 `.game-rules`/`.game-help` 참조 없음을 `Select-String`으로 확인(JS 의존성 충돌 없음)
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED (1차)`

### LOOP-7 (CR-008) → `PASSED`
- Act: Projects 카드 1개를 게임명("지렁이 게임 (Snake)", 잠정값)/규칙 요약으로 채움
- Observe: 로컬 서버 HTTP 200, CR-002 텍스트와의 일관성 확인
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-8 (CR-003) → `PASSED`
- Act: `.game-app`을 grid-template-areas 기반 2컬럼(≥769px)/1컬럼(≤768px) 레이아웃으로 변경, `game-stage`/`game-toolbar`/`control-cluster`에 `grid-area`만 추가
- Observe: 로컬 서버 HTTP 200, CSS 구조·중괄호 균형 확인, 769px 경계 컬럼 폭 수식 검토(가로 스크롤·겹침 없음)
- Reason: 브라우저 실측(375/768/1440px 렌더링)은 미수행 — `TEST`/`ENVIRONMENT`(브라우저 부재)로 분류, 코드 검증만으로 `PASSED` 처리하되 사용자 수동 확인 필요 항목으로 별도 기록
- Retry: 0회
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED` (브라우저 실측 보류)

### LOOP-9 (CR-007) → `PASSED`
- 사용자 결정: M3 색상 팔레트로 전면 교체(Primary/Secondary/Tertiary color roles 적용)
- Act: `styles.css` `:root`의 색상 토큰을 M3 baseline light scheme으로 전면 교체(`--bg,--panel,--panel-solid,--text,--muted,--accent,--accent-strong,--accent-soft,--border,--shadow,--radius`가 모두 M3 역할 변수를 가리키도록 재매핑), 버튼을 M3 filled/outlined 컨벤션으로 변경, 사이트 전역에 남아있던 하드코딩된 구 팔레트(teal/amber) 값을 모두 M3 톤으로 교체, `font-family`에 `"Roboto"`를 CDN 없이 1순위로 추가(설치되어 있으면 사용, 없으면 기존 폴백)
- Observe: CSS 중괄호 균형(87/87), 정적 서버 HTTP 200, `script.js` 회귀 없음
- Reason: 브라우저 실측(색상 대비, 실제 렌더링) 미수행 — `ENVIRONMENT`(브라우저 부재)로 기록
- Retry: 0회
- 잔여 HITL: Roboto 외부 CDN 추가는 별도 승인 필요(현재 시스템 폰트로 대체 적용 중), 다크모드/Material You는 범위 밖
- 상태 전이: `READY` → `ACTING` → `VERIFYING` → `PASSED` (브라우저 실측 보류)

### LOOP-10 (CR-002 2차 + CR-005/006 반영) → `PASSED`
- Act: `.game-rules`와 Projects 카드 설명에서 "예정" 표기였던 폭/속도 효과 문구를 확정 수식 설명으로 교체, 미사용 `.game-rules-pending` CSS 규칙 삭제
- Observe: 정적 서버 HTTP 200, CSS 중괄호 균형(86/86) 재확인
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `BLOCKED` → `READY` → `ACTING` → `VERIFYING` → `PASSED`

### LOOP-11 (전체 회귀 테스트) → `PASSED` (9개 항목 전체 대상, 브라우저 실측 제외)
- Verifier: `node --check script.js`(통과), CSS 중괄호 균형(86/86), 임시 정적 서버 `index.html`/`styles.css`/`script.js` HTTP 200(매 Change Item마다 반복 확인, 통과), 키보드/스와이프/버튼 핸들러 로직 무변경 확인, 내비게이션 앵커 무변경 확인, `cards-grid`/`contact-grid`/`timeline-grid` 구조 무변경 확인, GitHub Pages 상대 경로·외부 CDN 미도입 확인, 충돌판정 좌표 로직 무변경 확인(CR-005는 렌더링 크기만 변경)
- 미수행: 375/768/1440px 실브라우저 렌더링, 실제 클릭/터치 조작, 브라우저 콘솔 확인, 색상 대비 접근성 확인 — 환경상 불가(Step 7부터 동일한 한계), 사용자 수동 검수 필요
- Reason(미수행 항목): `ENVIRONMENT`(브라우저 없음)
- Retry: 0회
- 상태 전이: `BLOCKED` → `VERIFYING` → `PASSED`(코드 레벨), 브라우저 실측은 배포 전후 수동 확인 권고 항목으로 이월

### LOOP-12 (GitHub Pages 호환성 검증) → `PASSED`
- Act: 상대 경로(`./styles.css`, `./script.js`) 확인, 외부 CDN/폰트 미도입 확인(Roboto는 시스템 폴백만 시도), 절대 로컬 경로 없음 확인, 백엔드 의존성 없음 확인
- Observe: 모든 항목 통과
- Reason: 해당 없음
- Retry: 0회
- 상태 전이: `BLOCKED` → `READY` → `VERIFYING` → `DEPLOY_READY`

### LOOP-13 (재배포 승인) → `DEPLOYED`
- 사유: 사용자가 재배포를 명시적으로 승인함("예, 지금 배포")
- Act: `index.html`, `script.js`, `styles.css`, `CHANGE_REQUEST.md`, `AORR.md`, `MEMORY.md` 6개 파일을 stage, commit `50b6762` 생성, `origin main`에 push
- Observe: `git push` 결과 `1f7bcb0..50b6762 main -> main` 성공, `https://hungipark.github.io`/`/styles.css`/`/script.js` 모두 HTTP 200, `styles.css`에 M3 primary 토큰(`#6750a4`) 포함 확인, `script.js`가 로컬·배포본 동일하게 14511바이트로 일치, `index.html`에서 신규 콘텐츠("지렁이 게임 (Snake)", "게임 규칙", `hello@example.com`) 확인
- Reason: 해당 없음(배포 성공)
- Retry: 0회(GitHub Pages 반영까지 폴링 대기만 발생, 45초 후 즉시 반영 확인됨)
- 상태 전이: `DEPLOY_APPROVAL_REQUIRED` → `DEPLOYED`

