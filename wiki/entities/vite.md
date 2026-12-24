---
type: Entity
title: Vite
description: 개발할 때는 native ESM으로 묶지 않고 바로 뜨고, 배포할 때는 Rolldown으로 묶는 프런트엔드 build 도구. HMR, chunk와 hash 파일명, 배포 뒤 옛 chunk 오류, VITE_ 환경 변수까지.
tags: [vite, bundler, build, frontend, javascript]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: vite.lesson.json
sources:
  - id: npm
    resource: https://registry.npmjs.org/vite/latest
    title: "npm: vite 최신 버전"
  - id: guide
    resource: https://vite.dev/guide/
    title: "Vite: Getting Started"
  - id: why
    resource: https://vite.dev/guide/why.html
    title: "Vite: Why Vite"
  - id: features
    resource: https://vite.dev/guide/features.html
    title: "Vite: Features"
  - id: prebundle
    resource: https://vite.dev/guide/dep-pre-bundling.html
    title: "Vite: Dependency Pre-Bundling"
  - id: pluginreact
    resource: https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md
    title: "@vitejs/plugin-react README"
  - id: plugins
    resource: https://vite.dev/guide/using-plugins.html
    title: "Vite: Using Plugins"
  - id: pluginapi
    resource: https://vite.dev/guide/api-plugin.html
    title: "Vite: Plugin API"
  - id: server
    resource: https://vite.dev/config/server-options.html
    title: "Vite: Server Options"
  - id: shared
    resource: https://vite.dev/config/shared-options.html
    title: "Vite: Shared Options"
  - id: buildopt
    resource: https://vite.dev/config/build-options.html
    title: "Vite: Build Options"
  - id: build
    resource: https://vite.dev/guide/build.html
    title: "Vite: Building for Production"
  - id: env
    resource: https://vite.dev/guide/env-and-mode.html
    title: "Vite: Env Variables and Modes"
  - id: assets
    resource: https://vite.dev/guide/assets.html
    title: "Vite: Static Asset Handling"
  - id: perf
    resource: https://vite.dev/guide/performance.html
    title: "Vite: Performance"
  - id: trouble
    resource: https://vite.dev/guide/troubleshooting.html
    title: "Vite: Troubleshooting"
  - id: deploy
    resource: https://vite.dev/guide/static-deploy.html
    title: "Vite: Deploying a Static Site"
  - id: ssr
    resource: https://vite.dev/guide/ssr.html
    title: "Vite: Server-Side Rendering"
  - id: backend
    resource: https://vite.dev/guide/backend-integration.html
    title: "Vite: Backend Integration"
  - id: migration
    resource: https://vite.dev/guide/migration.html
    title: "Vite: Migration from v7"
  - id: v7
    resource: https://vite.dev/blog/announcing-vite7
    title: "Vite 7.0 is out!"
  - id: v8
    resource: https://vite.dev/blog/announcing-vite8
    title: "Vite 8.0 is out!"
  - id: v81
    resource: https://vite.dev/blog/announcing-vite8-1
    title: "Vite 8.1 is out!"
  - id: v84
    resource: https://vite.dev/blog/announcing-vite8-4
    title: "Vite 8.4 is out!"
  - id: splitting
    resource: https://rolldown.rs/in-depth/manual-code-splitting
    title: "Rolldown: Manual Code Splitting"
  - id: legacy
    resource: https://github.com/vitejs/vite/tree/main/packages/plugin-legacy
    title: "@vitejs/plugin-legacy README"
  - id: tailwind
    resource: https://tailwindcss.com/docs/installation/using-vite
    title: "Tailwind CSS: Installing with Vite"
  - id: cachecontrol
    resource: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
    title: "MDN: Cache-Control"
  - id: turbopack
    resource: https://nextjs.org/docs/app/api-reference/turbopack
    title: "Next.js: Turbopack"
  - id: webpack
    resource: https://webpack.js.org/concepts/
    title: "webpack: Concepts"
  - id: npmci
    resource: https://docs.npmjs.com/cli/commands/npm-ci
    title: "npm: npm ci"
  - id: pnpm
    resource: https://pnpm.io/motivation
    title: "pnpm: Motivation"
  - id: pnpmsec
    resource: https://pnpm.io/supply-chain-security
    title: "pnpm: Supply chain security"
---

# 한 줄 정의

개발할 때는 브라우저의 native ESM으로 요청한 파일만 변환해 바로 뜨고, 배포할 때는 Rolldown으로 묶어 정적 파일을 만드는 프런트엔드 build 도구다.

# 핵심 용어

- **bundler**: `import`를 따라가 모듈을 모으고 브라우저용 파일 몇 개로 묶는 도구. Vite 8의 bundler는 Rolldown이다.
- **native ESM**: 브라우저가 `import`와 `export`를 직접 처리하는 기능. dev server가 이것을 쓴다.
- **Dependency Pre-bundling**: npm 패키지만 미리 ESM 파일로 묶어 `node_modules/.vite`에 두는 동작.
- **HMR(Hot Module Replacement)**: 새로고침 없이 바뀐 모듈만 교체하는 기능.
- **chunk**: build 결과로 나온 JavaScript 파일 하나. `import()`가 있는 자리에서 나뉜다.
- **Code Splitting**: 결과를 여러 chunk로 나눠 필요할 때 받게 하는 기법.
- **Tree Shaking**: 아무도 쓰지 않는 export를 결과에서 빼는 최적화.
- **content hash**: 파일 내용으로 만든 값. 파일 이름에 넣어 오래 캐시할 수 있게 한다.
- **mode**: 어느 `.env` 파일을 읽을지 고르는 이름. 기본은 dev가 `development`, build가 `production`이다.

# 외워둘 숫자

- 확인한 버전은 Vite **8.4.6**이다.[^npm] Node.js **20.19 이상 또는 22.12 이상**이 필요하다.[^guide]
- dev server 기본 port는 **5173**이다. 이미 쓰고 있으면 다음 번호로 넘어간다.[^server]
- build 결과가 목표로 하는 브라우저는 Chrome **111**, Edge **111**, Firefox **114**, Safari **16.4** 이상이다.[^build]
- **4 KiB(4096 byte)**보다 작은 asset은 파일로 나가지 않고 base64로 코드에 들어간다.[^buildopt]
- chunk가 **500 kB**를 넘으면 build가 경고한다.[^buildopt]
- pre-bundling한 파일의 캐시는 `max-age=31536000`, **1년**이다.[^prebundle]

# 전체 정리

## 시작하기: 프로젝트 만들기와 index.html

React, Vue, Svelte, 순수 TypeScript로 SPA를 새로 만들 때 쓴다. template 이름 끝에 `-ts`가 붙으면 TypeScript다.

```bash
npm create vite@latest shop -- --template react-ts
cd shop && npm install
npm run dev        # dev server. http://localhost:5173
npm run build      # dist/에 배포 파일을 만든다
npm run preview    # dist/를 로컬에서 열어 본다
```

Vite의 시작점은 JavaScript가 아니라 **`index.html`**이다. `<script type="module" src="/src/main.tsx">`를 읽고 거기서 `import`를 따라간다. 그래서 `index.html`이 `public/`이 아니라 프로젝트 맨 위에 있다.[^guide]

| 폴더·파일 | 역할 |
|---|---|
| `index.html` | 시작점. build하면 chunk의 hash 이름이 채워진다 |
| `src/` | 변환하고 묶는 코드 |
| `public/` | 손대지 않고 그대로 복사하는 파일 |
| `dist/` | build 결과. git에 넣지 않는다 |
| `vite.config.ts` | 설정 |

`vite preview`는 결과를 **확인하는 용도**다. 운영 서버로 쓰지 않는다.[^deploy] 운영에서는 `dist/`를 Nginx나 CDN, 객체 저장소에 올린다.

## dev server: native ESM, Pre-bundling, HMR

원리는 단계에서 다뤘다. 묶지 않고, 요청한 파일만 변환하고, npm 패키지만 미리 묶는다. 여기서는 느리거나 이상할 때 보는 곳을 정리한다.

| 증상 | 원인 | 대응 |
|---|---|---|
| 패키지를 고쳤는데 그대로다 | pre-bundling 캐시 | `npx vite --force` |
| 첫 화면만 느리다 | 모듈 요청이 수천 개 | barrel file을 피하고 `server.warmup`으로 미리 변환 |
| 저장마다 전체 새로고침 | HMR을 받아 줄 모듈이 없거나 순환 import | `npx vite --debug hmr` |
| 새로고침이 유난히 느리다 | DevTools의 "Disable cache" | 끄고 다시 잰다 |

pre-bundling 캐시는 lockfile, Vite 설정, `NODE_ENV`가 바뀌면 저절로 새로 만든다.[^prebundle]

**barrel file**은 다른 파일의 export를 모아 다시 내보내는 `index.ts`다. `import { slash } from "./utils"` 한 줄이 `utils` 안의 파일을 전부 요청하게 만든다. `./utils/slash`를 직접 import하면 하나로 끝난다.[^perf] build에서는 Tree Shaking이 줄여 주지만 dev server에는 그 단계가 없다.

모듈이 아주 많은 앱을 위해 dev에서도 묶는 **bundled dev mode**가 8.1에 실험 기능으로 들어왔다.[^v81]

## 설정: plugin과 alias

설정은 `vite.config.ts` 하나다. `defineConfig`로 감싸면 편집기가 옵션을 알려 준다. 명령에 따라 달라야 하면 함수로 쓴다.

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => ({
  plugins: [react()],
  build: { sourcemap: mode === "staging" },
  server: { port: 3000, strictPort: true },
}));
```

`command`는 `serve` 아니면 `build`다. `strictPort`를 켜면 port가 차 있을 때 다른 번호로 옮기지 않고 멈춘다. CORS나 로그인 redirect 주소에 port가 박혀 있을 때 켠다.

**plugin**은 파일을 읽고 바꾸는 과정에 끼어드는 확장이다. Rollup의 plugin 규격에 Vite 전용 hook을 더한 모양이라 Rollup plugin도 많이 그대로 돈다.[^plugins]

| plugin | 하는 일 |
|---|---|
| `@vitejs/plugin-react` | JSX 변환과 Fast Refresh |
| `@tailwindcss/vite` | Tailwind CSS |
| `@vitejs/plugin-legacy` | 오래된 브라우저용 파일을 더 만든다 |
| `vite-plugin-checker` | 타입 검사를 다른 프로세스에서 돌린다 |
| `rollup-plugin-visualizer` | bundle 구성을 그림으로 보여 준다 |

직접 만들 때 자주 쓰는 hook은 `resolveId`(경로 찾기), `load`(내용 읽기), `transform`(내용 바꾸기)이다.[^pluginapi] 조심할 점은 느린 plugin이다. `transform`은 모듈마다 불리므로 하나만 느려도 dev server 전체가 느려진다.

**alias**는 `../../../shared/money` 같은 깊은 상대 경로를 줄이는 별명이다.

| 방법 | 설정하는 곳 | 아는 도구 |
|---|---|---|
| `resolve.alias` | `vite.config.ts` | Vite만. `tsconfig.json`에 `paths`를 한 번 더 적는다 |
| `resolve.tsconfigPaths: true` | `tsconfig.json`의 `paths` | Vite와 TypeScript[^shared] |
| **subpath imports** | `package.json`의 `imports` | Vite, TypeScript, Node.js |

8.4부터 Vite는 Node.js 표준인 subpath imports를 권한다.[^v84] `{ "imports": { "#/*": "./src/*" } }`를 적고 `import { won } from "#/shared/money.ts"`로 쓴다. 이 설정에서 확장자를 빼면 Vite는 build에 성공하지만 `tsc`는 `TS2307: Cannot find module`로 멈춘다. 확장자를 쓰고 `allowImportingTsExtensions`를 켜니 둘 다 통과했다.

## proxy와 CORS

개발할 때 화면은 `localhost:5173`, API는 `localhost:8080`이다. origin이 다르므로 브라우저가 **CORS**로 막는다. 해결은 둘이다. backend가 허용 header를 주거나, dev server가 대신 요청하게 한다. 뒤의 것이 proxy다.

```ts
server: {
  proxy: {
    "/api": {
      target: "http://localhost:8080",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
},
```

브라우저는 `/api/products`를 같은 origin에 요청하고, Vite가 backend의 `/products`로 넘긴다. `changeOrigin`은 `Host` header를 target의 주소로 바꾼다. 돌려 보니 backend에는 `url: "/products"`와 target의 host가 도착했다.

조심할 점이 셋이다.

- **proxy는 dev server에만 있다.** 배포하면 사라진다. 운영에서는 Nginx가 같은 일을 하거나 backend가 CORS를 허용해야 한다. "로컬에서는 됐는데 배포하니 CORS 오류"의 흔한 원인이다.
- **`server.cors: true`를 쓰지 않는다.** 아무 웹사이트나 내 dev server의 소스를 읽을 수 있다. 기본값은 localhost만 허용한다.[^server]
- **`--host`는 같은 네트워크에 연다.** 휴대폰으로 테스트할 때만 켠다. 다른 도메인 이름으로 들어오면 `server.allowedHosts`에 그 이름만 더한다.

## env와 mode

`.env` 파일을 읽어 `import.meta.env`로 준다. `VITE_`로 시작하는 것만 브라우저 코드에 들어가고, 들어간 값은 공개된 값이다.

| 파일 | 읽는 때 | git |
|---|---|---|
| `.env` | 항상 | 넣는다 |
| `.env.local` | 항상, 내 컴퓨터만 | 넣지 않는다 |
| `.env.staging` | `--mode staging` | 넣는다 |
| `.env.staging.local` | `--mode staging`, 내 컴퓨터만 | 넣지 않는다 |

mode가 붙은 파일이 안 붙은 파일을 이긴다. 실행할 때 이미 있던 shell 환경 변수는 파일보다 세다.[^env] CI에서 값이 이상하면 shell 변수부터 본다.

값은 전부 **문자열**이다. `VITE_PAGE_SIZE=20`을 넣고 확인했다.

```ts
typeof import.meta.env.VITE_PAGE_SIZE   // "string"
import.meta.env.VITE_PAGE_SIZE === 20   // false
```

숫자는 `Number()`로 바꾸고, `"false"`도 참이라는 점을 조심한다. `.env`를 고치면 dev server를 다시 켠다. 타입은 `vite-env.d.ts`의 `ImportMetaEnv`에 적는다.

mode와 `NODE_ENV`는 다른 것이다. `vite build --mode staging`도 `NODE_ENV`는 `production`이라 최적화된 결과가 나온다.[^env] 설정 파일 안에서는 `.env`가 저절로 읽히지 않는다. `loadEnv(mode, process.cwd())`로 읽는다.

## asset과 CSS

이미지, 글꼴, CSS도 `import`한다. 뒤에 붙이는 query로 받는 모양을 고른다.

| 쓰는 법 | 받는 것 |
|---|---|
| `import logo from "./logo.png"` | hash가 붙은 URL |
| `import sql from "./a.sql?raw"` | 파일 내용 문자열 |
| `import url from "./worker.js?url"` | 변환하지 않은 파일의 URL |
| `import css from "./a.css?inline"` | 화면에 넣지 않은 CSS 문자열 |
| `public/robots.txt` | import하지 않는다. `/robots.txt`로 그대로 나간다 |

화면에서 쓰는 파일은 `src/`에 두고 import한다. 없으면 build가 실패해서 바로 안다. `public/`은 이름이 바뀌면 안 되는 `robots.txt`, `favicon.ico`에 쓴다. 여기 파일은 hash가 없어 오래 캐시하면 안 된다.[^assets]

CSS는 네 가지가 바로 된다.

- **CSS Modules**: `price.module.css`로 저장하면 class가 파일마다 달라진다. `.price`가 `_price_1q1z7_1`이 됐다.
- **PostCSS**: `postcss.config.js`가 있으면 저절로 적용한다.[^features]
- **Tailwind CSS**: `@tailwindcss/vite`를 plugin에 넣고 CSS에 `@import "tailwindcss";` 한 줄을 쓴다.[^tailwind]
- **Sass**: `sass-embedded`를 설치하면 `.scss`를 읽는다.

dynamic import한 chunk의 CSS는 그 chunk와 함께 따로 나뉜다. 화면을 옮긴 순서에 따라 CSS가 붙는 순서가 달라져 모양이 바뀔 수 있다. 전역 selector끼리 덮어쓰는 방식에 기대지 않는다.

## TypeScript: 타입 검사는 하지 않는다

Vite는 `.ts`에서 타입을 **지우기만** 한다. 파일 하나만 보고 빠르게 바꾸려는 선택이다. 타입 검사는 파일 전체의 관계를 봐야 해서 이 방식과 맞지 않는다.[^features] 숫자 자리에 문자열을 넣은 코드로 확인했다.

```bash
npx vite build     # ✓ built. 성공한다
npx tsc --noEmit   # error TS2322: Type 'string' is not assignable to type 'number'.
```

그래서 둘을 이어 둔다.

```json
{
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc --noEmit",
    "build": "npm run typecheck && vite build"
  }
}
```

`tsconfig.json`에서 챙길 것은 셋이다.

| 설정 | 이유 |
|---|---|
| `"isolatedModules": true` | 파일 하나만 보고는 바꿀 수 없는 문법을 오류로 알린다 |
| `"moduleResolution": "bundler"` | 확장자 없는 import를 bundler처럼 찾는다 |
| `"types": ["vite/client"]` | `import.meta.env`와 `.svg` import의 타입을 준다 |

TypeScript의 문법과 설정은 [TypeScript](typescript.md) 레슨에 있다.

## build, chunk, bundle 분석

기본 설정으로 충분한 앱이 많다. 첫 화면이 느리거나 500 kB 경고가 나오면 그때 나눈다. 순서는 이렇다.

1. **무엇이 큰지 본다.** `rollup-plugin-visualizer`를 plugin에 넣고 build하면 `stats.html`에 패키지별 크기가 그려진다.
2. **통째로 들어온 것을 뺀다.** `import _ from "lodash-es"`는 302 kB, `import { debounce } from "lodash-es"`는 222 kB였다.
3. **화면 단위로 나눈다.** 경로마다 `lazy(() => import(...))`. 차트, 편집기처럼 큰 라이브러리를 쓰는 화면부터 한다.
4. **vendor chunk를 뗀다.** React처럼 크고 드물게 바뀌는 것만 묶는다.

경고를 없애려고 `chunkSizeWarningLimit`만 올리면 아무것도 나아지지 않는다.

| 옵션 | 기본값 | 바꿀 때 |
|---|---|---|
| `build.outDir` | `dist` | backend의 정적 폴더에 넣을 때 |
| `build.sourcemap` | `false` | 오류 추적에 올릴 때 `"hidden"` |
| `build.target` | `baseline-widely-available` | 더 오래된 브라우저를 지원할 때 |
| `build.minify` | `oxc` | 거의 바꾸지 않는다 |
| `base` | `/` | `/admin/` 같은 하위 경로에 배포할 때 |

`sourcemap: true`는 원본 소스를 누구나 보게 한다. `"hidden"`은 파일은 만들되 chunk에 주소를 적지 않는다.[^buildopt] 오류 추적 도구에 올린 뒤 `.map`은 배포에서 뺀다. `base`를 빠뜨리면 하위 경로에서 chunk가 전부 404가 난다.

## 배포: cache header, 옛 chunk, legacy 브라우저

`index.html`은 `no-cache`, `assets/`는 1년 캐시다. 배포 순서도 중요하다. **새 `assets/`를 먼저 올리고 `index.html`을 마지막에** 바꾼다. 거꾸로 하면 새 HTML이 아직 없는 chunk를 부른다. 옛 `assets/`는 바로 지우지 않는다.

| 콘솔이나 화면의 증상 | 원인 | 확인 |
|---|---|---|
| `Failed to fetch dynamically imported module` | 옛 탭이 사라진 chunk를 요청 | 배포 시각과 비교 |
| `.js` 응답이 200인데 `text/html` | SPA fallback이 chunk에도 적용됨 | `curl -I`로 `Content-Type` |
| 배포했는데 옛 화면 | `index.html`이 캐시됨 | `Cache-Control`, CDN 캐시 |
| 새로고침하면 404 | SPA fallback이 없음 | `try_files` |

fallback 설정과 `try_files`는 [Nginx](nginx.md) 레슨에 있다.

Vite는 문법만 바꾼다. `Array.fromAsync` 같은 **새 API는 채워 주지 않는다**.[^build] 목표보다 오래된 브라우저가 있으면 `@vitejs/plugin-legacy`를 쓴다. 오래된 브라우저용 chunk와 polyfill을 따로 만들고, 최신 브라우저는 원래 파일을 받는다.[^legacy] build가 두 배로 일하므로 접속 기록으로 정말 필요한지부터 확인한다.

## library mode, SSR, backend 연결

앱이 아닌 것을 만들 때의 세 갈래다.

**library mode**는 여러 앱이 쓸 패키지를 만든다. React는 `external`로 빼야 한다. 넣고 묶으면 앱에 React가 두 벌이 되어 hook이 깨진다.

```js
export default defineConfig({
  build: {
    lib: { entry: "lib/main.ts", formats: ["es", "cjs"], fileName: "use-flag" },
    rolldownOptions: { external: ["react"] },
  },
});
// use-flag.js 0.10 kB, use-flag.cjs 0.13 kB
```

타입 선언(`.d.ts`)은 나오지 않는다. `tsc`로 따로 만든다.

**SSR**은 Vite가 낮은 수준의 API만 준다. 문서도 라이브러리와 framework를 만드는 사람을 위한 것이라고 적는다.[^ssr] 앱을 만든다면 React Router나 TanStack Start처럼 Vite 위에 만든 framework를 고른다.

**backend 연결**은 HTML을 Spring이나 Django가 만들 때다.[^backend]

| | 개발 | 운영 |
|---|---|---|
| script 주소 | `http://localhost:5173/src/main.ts` | `manifest.json`에서 찾은 hash 이름 |
| 필요한 설정 | `server.cors.origin`에 backend 주소 | `build.manifest: true` |

`.vite/manifest.json`은 소스 이름과 hash 이름의 대응표다. backend가 이것을 읽어 `<script>`를 쓴다. hash 이름을 template에 손으로 적으면 다음 배포에서 깨진다.

## package manager와 lockfile

`package.json`에는 `^8.4.0`처럼 **범위**가 적힌다. **lockfile**은 실제로 설치한 정확한 버전을 의존성의 의존성까지 적은 파일이다. 반드시 git에 넣는다. 없으면 같은 커밋인데 어제와 오늘의 build가 달라진다.

| 명령 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `npm install` | `package.json`에 맞추고 lockfile을 고칠 수 있다 | 내 컴퓨터 |
| `npm ci` | `node_modules`를 지우고 lockfile 그대로 설치한다. 어긋나면 멈춘다 | CI, Docker |
| `pnpm install --frozen-lockfile` | lockfile을 고치지 않는다 | CI, Docker |

`npm ci`는 lockfile이 없어도 멈춘다.[^npmci]

**pnpm**은 패키지를 컴퓨터의 한곳에 두고 프로젝트에는 hard link로 잇는다. 프로젝트가 많을수록 디스크와 설치 시간이 준다. `package.json`에 적지 않은 패키지를 몰래 쓰는 것도 막아 준다.[^pnpm] 설치할 때 의존성의 script를 허락 없이 돌리지 않는 것이 기본이라 공급망 공격에도 더 안전하다.[^pnpmsec]

한 저장소에서는 하나만 쓴다. `package-lock.json`과 `pnpm-lock.yaml`이 함께 있으면 어느 쪽이 맞는지 알 수 없다. 취약한 패키지를 찾고 올리는 방법은 [의존성 보안](../concepts/dependency-security.md) 레슨에 있다.

## 대안 비교: webpack, Next.js, Turbopack

| 상황 | 고를 것 | 이유 |
|---|---|---|
| 로그인 뒤 쓰는 관리 화면, SPA | **Vite** | 정적 파일만 배포하면 끝난다 |
| 검색 노출, 첫 화면 속도가 매출인 서비스 | **Next.js** | SSR, 라우팅, 캐시가 정해져 있다 |
| webpack 설정과 plugin이 많은 기존 앱 | **webpack 유지** | 옮기는 비용이 이득보다 클 수 있다 |
| 여러 팀이 따로 배포하는 Module Federation | **webpack**부터 검토 | 원래 webpack의 기능이다. Vite는 plugin을 확인한다 |
| Vue, Svelte 앱 | **Vite** | 공식 도구가 Vite를 쓴다 |

webpack은 loader와 plugin으로 무엇이든 묶는다.[^webpack] 자유로운 대신 설정이 길다. Turbopack은 Next.js에 들어 있는 bundler로, Next.js 16부터 기본이다. `--webpack`으로 되돌릴 수 있다.[^turbopack] Vite와 Turbopack은 같은 자리의 경쟁자가 아니다. **SPA냐 framework냐**를 먼저 정하면 bundler는 따라온다.

webpack에서 Vite로 옮길 때 걸리는 곳은 거의 정해져 있다.

- `process.env.REACT_APP_*` → `import.meta.env.VITE_*`
- `require()`와 `require.context` → `import`와 `import.meta.glob`
- 확장자 `.js` 안의 JSX → `.jsx`나 `.tsx`로
- `index.html`을 프로젝트 맨 위로

## 버전: 7과 8에서 바뀐 것

| | 7 (2025-06-24) | 8 (2026-03-12) |
|---|---|---|
| bundler | Rollup | **Rolldown** |
| dev의 변환과 pre-bundling | esbuild | **Oxc, Rolldown** |
| CSS minify | esbuild | Lightning CSS |
| 설정 이름 | `rollupOptions`, `esbuild` | `rolldownOptions`, `oxc` |
| Node.js | 20.19+, 22.12+ | 같다 |

7은 Node.js 18을 버리고 기본 브라우저 목표를 `baseline-widely-available`로 바꿨다.[^v7] 8은 두 bundler를 하나로 합쳤다. 그전에는 개발에 esbuild, 배포에 Rollup을 써서 같은 코드가 다르게 처리되는 일이 있었다.[^v8]

8로 올리는 순서다.

1. 7의 최신으로 올리고 경고를 없앤다.
2. 8로 올린다. 옛 설정 이름은 호환 계층이 바꿔 준다.[^migration]
3. `rollupOptions`를 `rolldownOptions`로, `manualChunks`를 `codeSplitting`으로 옮긴다. 객체로 적은 `manualChunks`는 더는 동작하지 않는다.
4. `vite build` 결과를 `vite preview`로 열고 E2E 테스트를 돌린다. CommonJS 패키지의 default import를 특히 본다.
5. 직접 만든 plugin이 있으면 esbuild나 Rollup 내부에 기대는지 확인한다.

## 더 깊이

- **Environment API**: 브라우저, SSR, edge를 한 dev server에서 따로 다루는 구조. framework를 만들 때 본다. [Environment API](https://vite.dev/guide/api-environment.html)
- **HMR API**: `import.meta.hot`으로 직접 교체를 처리하는 방법. [HMR API](https://vite.dev/guide/api-hmr.html)
- **JavaScript API**: `createServer`, `build`를 코드에서 부르는 방법. [JavaScript API](https://vite.dev/guide/api-javascript.html)
- **Web Worker와 WebAssembly**: `?worker` import와 `.wasm`. [Features](https://vite.dev/guide/features.html#web-workers)
- **Glob import**: `import.meta.glob`으로 폴더의 파일을 한꺼번에 가져오기. [Glob Import](https://vite.dev/guide/features.html#glob-import)
- **CSP**: `html.cspNonce`로 nonce 붙이기. [Content Security Policy](https://vite.dev/guide/features.html#content-security-policy-csp)
- **배포 서비스별 설정**: GitHub Pages, Netlify 등. [Deploying a Static Site](https://vite.dev/guide/static-deploy.html)

# 면접 질문

## Vite의 dev server는 왜 빠른가요?

**묶지 않고 시작하기 때문이다.** 서버를 먼저 띄우고, 브라우저가 native ESM의 `import`로 요청한 파일만 그때 변환한다. 앱이 커져도 시작 시간이 거의 늘지 않는다.

npm 패키지는 예외다. CommonJS를 ESM으로 바꾸고 요청 수를 줄이려고 미리 묶어 둔다. 고친 뒤에는 HMR로 그 모듈만 바꾼다. 약점도 말한다. 한 화면이 부르는 모듈이 수천 개면 요청이 많아 첫 로딩이 느리다.

## 그럼 배포할 때도 묶지 않으면 되지 않나요?

안 된다. 파일을 받아야 그 안의 다음 `import`를 알 수 있어서, `import`가 깊은 만큼 왕복이 이어진다. 로컬에서는 왕복이 거의 0이지만 실제 네트워크에서는 그대로 지연이 된다.

그래서 build는 묶고, Tree Shaking과 minify로 줄이고, `import()`에서 chunk로 나눈다. 개발과 배포의 방식이 다르므로 배포 전에 build 결과를 따로 확인한다.

## 배포 직후 일부 사용자에게만 흰 화면이 나옵니다. 원인과 대응은요?

열려 있던 탭이 **사라진 옛 chunk**를 요청한 것이다. 콘솔의 `Failed to fetch dynamically imported module`, webpack이라면 `ChunkLoadError`로 확인한다.

대응은 세 겹이다. `index.html`에 `no-cache`를 줘서 새로 여는 탭은 새 이름을 받게 한다. 옛 `assets/`를 며칠 남긴다. 그래도 실패하면 `vite:preloadError`에서 한 번만 새로고침한다. 없는 `.js`에 `index.html`을 돌려주지 않게 서버 설정도 고친다.

## 파일 이름에 hash를 넣는 이유는 무엇인가요?

오래 캐시하면서도 배포를 바로 반영하려는 것이다. 이름이 같으면 내용도 같으니 1년을 캐시해도 된다. 내용이 바뀌면 이름이 바뀌어 새 파일을 받는다. 이름을 알려 주는 `index.html`만 매번 확인하면 된다.

한 걸음 더 가면, chunk 안에 다른 chunk의 이름이 적혀 있어 하나를 고쳐도 여러 hash가 바뀐다. 크고 잘 안 바뀌는 React를 vendor chunk로 떼면 다시 받는 양이 준다.

## 프런트엔드에서 API key를 어떻게 숨기나요?

숨길 수 없다. `VITE_` 변수는 build할 때 JavaScript에 글자로 들어간다. minify해도 읽힌다. 요청에 실어 보내는 값도 DevTools의 Network에 보인다.

비밀이 필요한 호출은 **backend가 대신** 한다. 지도처럼 원래 공개하는 key는 도메인과 사용량을 제한한다. 이미 배포했다면 코드에서 지우는 것이 아니라 key를 폐기하고 다시 발급한다.

## build는 성공했는데 운영에서 타입 오류 같은 버그가 났습니다. 왜 못 잡았나요?

Vite는 타입을 지우기만 하고 검사하지 않는다. build 성공은 타입이 맞다는 뜻이 아니다. CI에 `tsc --noEmit`을 넣어 실패하면 배포를 막는다.

그래도 남는 구멍은 API 응답이다. 타입은 실행할 때 없으므로, 서버가 다른 모양을 주면 `tsc`도 모른다. 경계에서 값을 검증한다.

# 최신 동향

- **Vite 8 (2026-03-12)**: esbuild와 Rollup을 Rust로 만든 Rolldown 하나로 바꿨다. Vite 팀은 Rollup보다 10~30배 빠르다고 밝혔고, build가 46초에서 6초로 준 사례를 소개했다.[^v8]
- **Vite 8.1 (2026-06-23)**: dev에서도 묶는 bundled dev mode와, 한 chunk의 수정이 다른 chunk의 hash로 번지지 않게 하는 `build.chunkImportMap`이 실험 기능으로 들어왔다.[^v81]
- **Vite 8.4 (2026-11-26)**: 허용한 파일만 내주는 dev server 검사(`server.fs.strict: "extended"`)를 고를 수 있고, 다음 major에서 기본으로 바꿀 계획이다. Chrome 156, Firefox 155부터는 실패한 dynamic import를 다시 시도할 수 있다.[^v84] 일시적인 네트워크 오류에는 도움이 되지만 지워진 chunk는 다시 요청해도 없다.
- **bundler가 Rust로 옮겨 간다**: Vite는 Rolldown, Next.js 16은 Turbopack이 기본이다.[^v8][^turbopack] 속도 차이가 줄면 고르는 기준은 framework와 plugin 호환이 될 것이다. 이 문장은 추론이다.

# 이어지는 레슨

## 먼저

- [JavaScript](javascript.md): ESM과 CommonJS가 어떻게 다른지
- [React](react.md): `lazy`와 `Suspense`, 컴포넌트가 다시 그려지는 원리

## 다음

- [TypeScript](typescript.md): Vite가 하지 않는 타입 검사
- [Vitest와 Testing Library](vitest-testing-library.md): Vite 설정을 그대로 쓰는 테스트 도구
- [Nginx](nginx.md): `dist/`를 내주는 서버와 `try_files`
- [의존성 보안](../concepts/dependency-security.md): lockfile에 적힌 패키지의 취약점 찾기

[^npm]: npm: vite 최신 버전
[^guide]: Vite: Getting Started
[^why]: Vite: Why Vite
[^features]: Vite: Features
[^prebundle]: Vite: Dependency Pre-Bundling
[^pluginreact]: @vitejs/plugin-react README
[^plugins]: Vite: Using Plugins
[^pluginapi]: Vite: Plugin API
[^server]: Vite: Server Options
[^shared]: Vite: Shared Options
[^buildopt]: Vite: Build Options
[^build]: Vite: Building for Production
[^env]: Vite: Env Variables and Modes
[^assets]: Vite: Static Asset Handling
[^perf]: Vite: Performance
[^trouble]: Vite: Troubleshooting
[^deploy]: Vite: Deploying a Static Site
[^ssr]: Vite: Server-Side Rendering
[^backend]: Vite: Backend Integration
[^migration]: Vite: Migration from v7
[^v7]: Vite 7.0 is out!
[^v8]: Vite 8.0 is out!
[^v81]: Vite 8.1 is out!
[^v84]: Vite 8.4 is out!
[^splitting]: Rolldown: Manual Code Splitting
[^legacy]: @vitejs/plugin-legacy README
[^tailwind]: Tailwind CSS: Installing with Vite
[^cachecontrol]: MDN: Cache-Control
[^turbopack]: Next.js: Turbopack
[^webpack]: webpack: Concepts
[^npmci]: npm: npm ci
[^pnpm]: pnpm: Motivation
[^pnpmsec]: pnpm: Supply chain security
