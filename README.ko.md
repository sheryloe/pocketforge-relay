# PocketForge Relay

> 워크스테이션이 아니라 제어면을 휴대하세요.

[English](README.md) · **한국어** · [日本語](README.ja.md)

[![CI](https://github.com/sheryloe/pocketforge-relay/actions/workflows/ci.yml/badge.svg)](https://github.com/sheryloe/pocketforge-relay/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/sheryloe/pocketforge-relay)](https://github.com/sheryloe/pocketforge-relay/releases/latest)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
![Node.js 22+](https://img.shields.io/badge/node-%3E%3D22-339933.svg)
![Runtime dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-brightgreen.svg)

**PocketForge Relay는 휴대전화에서 소프트웨어 빌드를 시작하고, 지켜보고,
검증하는 오픈 소스 자체 호스팅 모바일 우선 제어면입니다. 실제 작업은 로컬
PC, 자체 호스팅 러너 또는 클라우드 러너에서 실행됩니다.**
`변경 → 빌드 → 테스트 → 산출물 → 검증` 루프를 추적 가능한 증거 사슬로
남기고, AI가 만든 제안도 신뢰하지 않는 입력으로 보고 다른 요청과 똑같이
허용 목록과 사람의 승인을 거치게 합니다.

휴대전화는 노트북을 흉내 내는 대신 개발 루프를 지휘해야 합니다.

<p align="center">
  <img src="docs/assets/demo.gif" width="300" alt="데모: 휴대전화 크기 화면에서 언어 전환부터 산출물 3개 확인까지 진행하는 PocketForge Relay v0.1.0">
</p>

*`v0.1.0` 태그를 휴대전화 크기(390 x 844) 브라우저에서 20초 동안 녹화한
화면입니다. 언어를 바꾸고, 토큰으로 연결하고, 내장 데모를 실행한 뒤 실시간
로그를 보고 산출물 3개를 받습니다. 실제 휴대전화에 설치한 화면은 아니며,
Android 기기 루프는 아직 `NOT RUN`입니다.*

[한눈에 보기](#한눈에-보기) ·
[빠른 시작](#빠른-시작) ·
[다른 도구와 차이](#다른-도구와-무엇이-다른가요) ·
[AI 방향](#ai-방향-증거-중심-ai-개발-루프) ·
[오픈소스 기여](#이-프로젝트가-오픈소스에-기여하는-것) ·
[FAQ](#자주-묻는-질문) ·
[기여하기](#기여)

## 한눈에 보기

| 질문 | 답 |
| --- | --- |
| 무엇인가요? | 원격으로 빌드를 실행하고 검증하는 릴레이 서버와 설치형 모바일 PWA |
| 누구를 위한 건가요? | 휴대전화로 빌드를 시작하고 로그와 산출물을 확인하려는 유지관리자와 개발자 |
| 작업은 어디서 실행되나요? | 내 PC, 자체 호스팅 러너, 또는 선택 시 GitHub Actions. 휴대전화에서는 실행하지 않습니다 |
| 지금 무엇을 빌드할 수 있나요? | 번들 웹 데모, 그리고 공개 GitHub 저장소를 Node.js·Android Gradle·CMake 고정 프리셋으로 |
| 보안은 어떻게 지키나요? | Bearer 토큰, 셸 입력 대신 허용 목록 프리셋, 작업별 워크스페이스, 자원 제한, 비밀정보 마스킹 |
| AI를 쓰나요? | 기본 비활성인 제안 전용 에이전트 경계만 있고, 연결된 AI 공급자는 없습니다 |
| 어떻게 검증하나요? | 자동 테스트 180개 이상과, 모든 확인 항목을 `PASS`·`FAIL`·`NOT RUN`으로 표시한 날짜별 기록 |
| 요구 사항 | Node.js 22 이상, Git. 런타임 npm 의존성 0개 |
| UI 언어 | 영어, 한국어, 일본어 |
| 상태 | 동작하는 MVP. [`v0.1.0`](https://github.com/sheryloe/pocketforge-relay/releases/tag/v0.1.0)을 2026-12-21에 GitHub 릴리스로 게시 |
| 라이선스 | Apache License 2.0 |

## PocketForge Relay는 어떤 문제를 해결하나요?

모바일 편집기, 원격 셸, 호스팅 워크스페이스, CI, 코딩 에이전트는 책상을
떠나 개발할 때 필요한 일의 일부씩만 맡습니다. 전체 증거 루프를 책임지는
도구는 없습니다.

```text
변경 → 빌드 → 테스트 → 산출물 → 검증 → 반복
```

PocketForge Relay는 이 루프를 휴대전화에서 조율합니다. Android Studio,
VS Code, Termux, Codex, Claude Code 또는 CI를 대체하지 않습니다. 명시적인
어댑터와 제한된 러너 기능으로 이 도구들을 잇고, 실제로 실행된 내용을 기록해
휴대전화 화면에 뜬 결과를 믿을 수 있게 합니다.

## 동작 방식

1. 내가 관리하는 컴퓨터에서 릴레이를 실행하고 휴대전화로 PWA를 엽니다.
2. 소스(번들 데모 또는 공개 GitHub 저장소와 ref)와 허용 목록의 빌드
   프리셋을 고릅니다.
3. 릴레이가 새 워크스페이스에 소스를 받아 시간·로그·산출물 제한 안에서
   프리셋을 실행합니다.
4. 로그와 상태 변화가 Server-Sent Events로 휴대전화에 전달됩니다.
5. 산출물은 스냅숏으로 보관되고 SHA-256 해시가 기록되며, 인증된 경로로
   내려받아 무엇이 만들어졌는지 정확히 확인할 수 있습니다.

```mermaid
flowchart LR
  Phone["모바일 PWA"] -->|"Bearer 토큰 + JSON"| Relay["Relay API"]
  Relay --> Local["로컬 작업 관리자"]
  Relay --> Actions["Actions 실행 관리자"]
  Relay --> Device["단말 작업 런타임"]
  Local --> Runner["허용 목록 프리셋 러너"]
  Actions --> GHA["허용된 GitHub Actions"]
  Device --> ADB["승인된 Android 단말"]
  Runner --> Evidence["로그 + 산출물 + 상태"]
  GHA --> Evidence
  ADB --> Evidence
  Evidence --> Phone
```

상세 계약과 신뢰 경계는
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md),
[`docs/PROTOCOL.md`](docs/PROTOCOL.md),
[`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md)에 있습니다.

## 다른 도구와 무엇이 다른가요?

| 도구 분류 | 제공하는 것 | PocketForge Relay가 더하는 것 |
| --- | --- | --- |
| 원격 셸 (SSH, Termux) | 명령 접근 | 클라이언트의 임의 셸 없음. 허용 목록의 제한된 프리셋만 실행 |
| 호스팅 워크스페이스 | 원격 머신 전체 | 이미 가진 하드웨어에서 실행. 휴대전화는 IDE가 아니라 제어기 |
| 코딩 에이전트 (Codex, Claude Code) | 코드 변경 제안 | 제안에서 빌드·산출물·단말 결과까지 이어지는 검토와 증거 경로 |
| CI (GitHub Actions) | 워크플로 실행 | 휴대전화의 일회성 승인, 실행 추적, digest로 확인한 증거 다운로드 |

PocketForge Relay는 IDE, 원격 데스크톱, 호스팅 CI 서비스, 제한 없는 셸을
가진 자율 에이전트가 **아닙니다**.

## 현재 동작하는 MVP

- 영어·한국어·일본어를 지원하는 모바일 우선 설치형 PWA
- API 경로의 Bearer 토큰 인증
- 대기·실행·로그·산출물·완료 기록의 명시적 제한
- 작업별 분리 워크스페이스
- 사용자 셸 명령 대신 허용 목록 빌드 프리셋
- Server-Sent Events 기반 로그와 상태 전송
- 프로토콜 v1 요청·SSE envelope, 재시작 후 읽을 수 있는 작업 projection,
  중단 감사 기록의 안전한 종결
- 복구 작업의 로그·산출물 접근과 완료 작업의 기록·워크스페이스·로그·산출물
  스냅숏을 함께 지우는 명시적 삭제
- 인증된 산출물 다운로드와 외부 패키지가 필요 없는 번들 데모
- 릴레이 소유 산출물 스냅숏과 선택적 전용 키 HMAC-SHA256 매니페스트
- 고정 프리셋 단계를 위한 선택적 digest 고정·비루트·네트워크 차단 컨테이너
  경계(계약 테스트 완료, 실제 데몬 실행은 이 환경에서 `NOT RUN`)
- Node.js, Android Gradle, CMake 프리셋
- 자식 프로세스 환경 변수 허용 목록, 방어적 비밀정보 마스킹, 프로세스와
  산출물 마무리를 기다리는 비동기 정상 종료
- 정확한 대상·ref 허용 목록, 만료 승인, 상태·취소 API, 제한된 ZIP 증거
  다운로드와 명시적인 완료 실행 삭제를 갖춘 선택적 GitHub Actions 어댑터
- 검토된 APK 스냅숏, 일회성 승인, 인증된 증거 다운로드, 재시작 복구,
  명시적 증거 삭제를 갖춘 선택적 Android 단말 증거 경로

Actions와 Android 연동은 기본적으로 비활성화됩니다. Android PWA 승인
화면은 기록된 저장소·확정 커밋과 APK 해시, 패키지·버전, 불투명 단말
식별자를 먼저 보여 줍니다. 승인 비밀은 브라우저 메모리에만 남고, API는
ADB 명령이나 파일 경로를 입력으로 받지 않습니다.

## 빠른 시작

요구 사항: Node.js 22 이상, Git

```powershell
$env:POCKETFORGE_TOKEN = "충분히-길고-무작위인-토큰"
npm start
```

<http://127.0.0.1:8787>을 열고 토큰을 입력한 뒤 **Bundled web demo**를
선택해 실행하세요. 데모는 다음 산출물을 반환합니다.

- `dist/index.html`
- `dist/build-report.json`
- `.pocketforge-result/build-summary.json`

같은 신뢰 네트워크의 휴대전화에서 접속하려면 다음과 같이 실행합니다.

```powershell
$env:POCKETFORGE_TOKEN = "충분히-길고-무작위인-토큰"
$env:HOST = "0.0.0.0"
npm start
```

그다음 `http://<PC-LAN-IP>:8787`에 접속합니다. 현재 MVP를 공용 인터넷에
직접 노출하지 마세요.

Actions와 Android 연동은 서버 설정을 모두 채워야 켜집니다.
[`docs/GITHUB_ACTIONS.md`](docs/GITHUB_ACTIONS.md),
[`docs/ANDROID_DEVICE_EVIDENCE.md`](docs/ANDROID_DEVICE_EVIDENCE.md),
[`docs/CONFIGURATION.md`](docs/CONFIGURATION.md)를 확인하세요.

## 검증

```powershell
npm run check
npm test
```

구현된 기능과 특정 환경에서 실제 실행한 기능을 구분합니다. 현재 증거는
[`docs/VERIFICATION.md`](docs/VERIFICATION.md)를 확인하세요.

## 현재 경계

프로세스 러너는 강화된 샌드박스가 **아닙니다**. 컨테이너 또는 마이크로
VM 격리가 구현될 때까지 신뢰할 수 있는 저장소만 실행하세요.

자동화 테스트는 로컬 조율, Actions·Android 어댑터 계약, 인증 API, 모바일
UI 계약과 번역 동등성을 가짜 도구와 로컬 픽스처로 검사합니다. 이것만으로
다음을 입증하지 않습니다.

- 신뢰하지 않는 저장소를 위한 강화된 격리
- 실제 Android SDK/JDK 빌드
- 물리 Android 단말 설치·실행·logcat·crash·스크린샷 수집
- 실제 GitHub Actions 취소와 비공개 저장소 접근
- 실제 프로젝트별 네이티브 CMake 빌드
- 다중 사용자 권한, 비공개 저장소 접근, 공용 인터넷 안전성

허용 목록의 공개 저장소 워크플로 하나는 실제로 실행·추적했고 로그·증거 ZIP을
릴레이를 통해 내려받아 digest를 확인했습니다. 실제 취소는 `NOT RUN`입니다.
Android SDK·단말 검사도 `NOT RUN`이며 계약 테스트로 성공을 추론하지 않습니다.

## AI 방향: 증거 중심 AI 개발 루프

AI는 몇 초 만에 패치를 제안할 수 있지만, 소프트웨어를 전달하려면 사람의
의도에서 정확한 소스, 제한된 실행, 산출물, 런타임 증거까지 이어지는 신뢰할
수 있는 사슬이 필요합니다. PocketForge Relay는 이 사슬을 검토 가능하고
특정 공급자에 종속되지 않게 만드는 것을 목표로 합니다.

```text
사람의 의도 → AI 보조 제안 → 명시적 검토 → 허용 목록 어댑터
            → 빌드 또는 단말 증거 → 사람의 결정 → 반복
```

현재 MVP에는 기본 비활성·공급자 중립 제안 관리자가 있지만 운영용 AI 공급자
어댑터는 없습니다. 명령을 실행하거나 패치를 쓸 수도 없습니다. 구현된 제안
전용 코어와 현재 `NOT RUN`인 공급자 경계는
[`docs/AGENT_PROPOSALS.md`](docs/AGENT_PROPOSALS.md)에 설명되어 있습니다.

앞으로의 모든 AI 보조 작업이 지켜야 할 규칙:

- **임의 셸 텍스트 금지:** 클라이언트 입력도, AI 제안도 셸 명령이 되지 않습니다.
- **기본 권한 최소화:** Actions 실행, Android 설치, 향후 병합·릴리스·배포에는
  명시적 승인이 필요합니다.
- **AI 제안은 신뢰하지 않는 입력:** 사람의 요청과 같은 허용 목록과 검토 단계를
  통과해야 합니다.
- **기본적으로 데이터를 내보내지 않음:** 소스, 로그, 화면 캡처, 증거를 외부 AI
  공급자에게 보내려면 운영자의 명시적 동의가 필요합니다.
- **정직한 결과:** 모든 결과는 `PASS`, `FAIL`, `NOT RUN` 중 하나이며 추정된
  성공은 없습니다.
- 릴레이가 관리하는 로그에는 방어적 비밀정보 마스킹을 적용하지만, 저장소가
  생성한 산출물은 신뢰한 저장소의 출력이며 비밀이 없음을 보장하지 않습니다.
  단말 증거는 공유 전에 개인정보 검토가 필요합니다.

## 이 프로젝트가 오픈소스에 기여하는 것

PocketForge Relay는 앱 하나가 아니라 생태계가 다시 쓸 수 있는 부품을 내놓는
것을 목표로 합니다.

| 기여 | 내용 | 위치 |
| --- | --- | --- |
| 공급자 중립 어댑터 프로토콜 | 소스·러너·산출물·단말·에이전트 어댑터를 위한 버전 있는 계약 | [`docs/PROTOCOL.md`](docs/PROTOCOL.md) |
| 증거 어휘 | 실행한 확인과 가정을 구분하는 엄격한 `PASS` / `FAIL` / `NOT RUN` 모델 | [`docs/VERIFICATION.md`](docs/VERIFICATION.md) |
| AI 제안 경계 | 코딩 에이전트 출력을 신뢰하지 않는 검토 대상 입력으로 다루는 참조 설계 | [`docs/AGENT_PROPOSALS.md`](docs/AGENT_PROPOSALS.md) |
| 파일럿 보고서 형식 | 실제 빌드 실행을 날짜·경로 안전·기계 검증 가능한 형태로 남기는 보고서 | [`docs/PILOT_PROGRAM.md`](docs/PILOT_PROGRAM.md) |
| 위협 모델 | 원격으로 시작하는 빌드의 신뢰 구역과 통제 | [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) |

AI 도구 지원을 받게 되면, 결과를 테스트와 증거로 확인할 수 있는 유지관리
작업에 씁니다.

- 이슈를 분류하고 재현 가능한 증거를 제한된 작업 제안으로 변환
- 빌드·단말 로그를 분류하고 자동 실행 없이 다음 확인 항목을 제안
- 익숙하지 않은 빌드 생태계를 위한 어댑터 적합성 테스트 생성
- 보안 경계 변경 검토와 번역 문서의 의미 일치 확인
- 추정된 성공이 아니라 실행된 검증에서 릴리스 노트 초안 작성
- 새 기여자가 작고 검증 가능한 첫 작업을 찾도록 안내

이 목표의 날짜별 근거와 남은 공백은
[오픈 소스 신청 요약](docs/OPEN_SOURCE_APPLICATION.md)에 정리되어 있습니다.

## 로드맵

- **현재:** v0.1.0을 게시했습니다. 모든 외부 통합 주장을 날짜가 있는
  증거에 계속 연결합니다.
- **다음:** 제한된 파일럿 보고서를 모으고, 외부 기여를 빠르게 검토하며,
  어댑터 적합성 테스트를 늘립니다.
- **장기:** 설치·병합·릴리스·배포의 사람 승인을 유지하면서 AI 보조 수정
  브랜치, 서명된 사용자·단말 페어링, 출처 증명, 정책 어댑터를 지원합니다.

진척은 커밋 수나 모델 이름이 아니라 재현 가능한 파일럿 보고서, 유용한 외부
어댑터, 외부 기여, 릴리스, 해결된 유지관리 이슈로 측정합니다.
[`ROADMAP.md`](ROADMAP.md)를 참고하세요.

## 자주 묻는 질문

### 클라우드 서비스 없이 휴대전화로 빌드를 시작할 수 있나요?

네. 내 PC나 서버에서 릴레이를 실행하고 같은 신뢰 네트워크의 휴대전화에서
PWA를 열면 됩니다. GitHub Actions는 선택 어댑터이지 필수가 아닙니다.

### 빌드가 휴대전화에서 실행되나요?

아니요. 휴대전화는 요청을 보내고 로그를 받아 보고 산출물을 내려받기만
합니다. 실행은 모두 릴레이 호스트나 허용 목록의 원격 러너에서 일어납니다.

### 어떤 프로젝트를 빌드할 수 있나요?

번들 데모와 공개 GitHub 저장소입니다. 고정 프리셋은 Node.js 테스트,
Node.js 빌드, Android 디버그 APK(Gradle wrapper), CMake 릴리스 빌드입니다.
비공개 저장소는 아직 지원하지 않습니다.

### AI 코딩 에이전트를 자동으로 실행하나요?

아니요. 기본 비활성인 제안 전용 에이전트 경계만 있고, 연결된 AI 공급자가
없으며, 명령 실행이나 패치 작성도 할 수 없습니다. Codex나 Claude Code 같은
도구용 어댑터를 계획하고 있으며, 이 어댑터도 사람이 검토한 뒤에야 빌드가
실행되는 제안만 만들게 됩니다.

### 인터넷에 공개해도 안전한가요?

아니요. MVP는 길고 무작위인 토큰을 쓰는 신뢰 네트워크 안에서 쓰도록
설계했습니다. 강화된 샌드박스가 아니므로 신뢰하는 저장소만 빌드하세요.
[`SECURITY.md`](SECURITY.md)를 참고하세요.

### 실제 Android 단말에서 검증했나요?

아직 아닙니다. Android 경로는 가짜 도구로 계약 테스트만 했고, 물리 단말
설치·실행·로그·스크린샷은 `NOT RUN`입니다.

### 어떻게 기여하나요?

[`docs/GOOD_FIRST_ISSUES.md`](docs/GOOD_FIRST_ISSUES.md)에서 입문 작업을
고르거나 파일럿 보고서를 보내 주세요. 자세한 내용은 아래에 있습니다.

## 기여

작고 검토 가능한 어댑터, 파서, 예제, 테스트, 보안 개선과 문서 수정은
환영합니다. 기여 전에 [`CONTRIBUTING.md`](CONTRIBUTING.md)와
[`SECURITY.md`](SECURITY.md)를 읽어 주세요. 번역 규칙은
[`docs/LOCALIZATION.md`](docs/LOCALIZATION.md)를 따릅니다.

좋은 첫 기여에는 어댑터 적합성 테스트 픽스처, 실패 파서 테스트, 접근성·번역
수정, 민감 정보를 제거한 재현 가능한 파일럿 보고서가 포함됩니다. 구현을
약속하거나 배정하기 전에 유지관리자가 범위를 확인합니다. 현재 관리 중인
입문 작업은 [`docs/GOOD_FIRST_ISSUES.md`](docs/GOOD_FIRST_ISSUES.md)에
정리되어 있습니다.

[범위가 제한된 첫 이슈를 제안](https://github.com/sheryloe/pocketforge-relay/issues/new?template=good-first-issue.yml)하거나
[파일럿 보고서 양식](https://github.com/sheryloe/pocketforge-relay/issues/new?template=pilot-report.yml)으로
실행 증거를 제출하세요. 범위가 불명확하면 큰 패치를 작성하기 전에 먼저
제안 이슈를 열어 주세요.

기계가 읽을 수 있는 프로젝트 정보는
[`docs/PROJECT_BRIEF.yaml`](docs/PROJECT_BRIEF.yaml)에 있습니다.

## 라이선스

Apache License 2.0. [`LICENSE`](LICENSE)를 확인하세요.
