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
