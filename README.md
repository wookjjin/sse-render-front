# 💬 SSE Render Front

> **Nuxt 4 + Tailwind v4 + Nuxt UI** 기반의 AI 채팅 프론트엔드
> OpenAI API의 **SSE(Stream)** 응답을 실시간으로 렌더링합니다.

---

## 🚀 프로젝트 개요

이 프로젝트는 **AI 채팅 UI**를 구현하기 위한 Nuxt 4 프론트엔드입니다.
서버(NestJS)는 OpenAI API와 통신하며 SSE 기반으로 데이터를 스트리밍합니다.
프론트에서는 이 스트림을 실시간으로 수신하여 대화 내용을 표시합니다.

---

## 🧱 기술 스택

| 구분 | 기술 | 설명 |
|------|------|------|
| Framework | **Nuxt 4 (Vue 3 + Vite)** | 최신 Nuxt 기반 SSR/SPA 지원 |
| UI Library | **@nuxt/ui** | Nuxt 공식 UI 컴포넌트 라이브러리 |
| Styling | **Tailwind CSS v4** + Native CSS | 유틸리티 + 커스텀 스타일 |
| State | **Pinia** | 채팅 상태 및 로딩 관리 |
| Chat API | **NestJS (SSE)** | OpenAI와 통신 및 스트리밍 응답 전송 |
| Deployment | **Netlify** | 정적 사이트 호스팅 및 자동 배포 |

---

## 📂 디렉터리 구조

```bash
sse-render-front/
├─ app/
│  ├─ pages/
│  │  └─ chat.vue              # 채팅 메인 페이지
│  ├─ components/
│  │  ├─ ChatInput.vue         # 메시지 입력 컴포넌트
│  │  ├─ ChatMessageList.vue   # 메시지 리스트 컴포넌트
│  ├─ store/
│  │  └─ chat.ts               # Pinia 채팅 상태 관리
│  └─ utils/
│     └─ sse-client.ts         # SSE 통신 유틸
│
├─ assets/
│  └─ css/
│     └─ tailwind.css
│
├─ nuxt.config.ts
└─ package.json
