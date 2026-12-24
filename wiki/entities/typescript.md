---
type: Entity
title: TypeScript
description: 실행 전에 타입 오류를 찾고 실행할 때는 타입이 사라지는 TypeScript의 원리와 타입 문법, tsconfig, Runtime Validation, 7.x Native Compiler까지.
tags: [typescript, frontend, types, javascript]
status: draft
generated:
  by: claude-code/claude-opus-5-6
  at: "2026-12-24T00:00:00+09:00"
stale_after: "2027-06-24"
x-study-lesson: typescript.lesson.json
sources:
  - id: ts71
    resource: https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/
    title: "Announcing TypeScript 7.1"
  - id: ts70
    resource: https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/
    title: "Announcing TypeScript 7.0"
  - id: ts60
    resource: https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/
    title: "Announcing TypeScript 6.0"
  - id: zodi
    resource: https://zod.dev/
    title: "Zod: Intro"
  - id: node-ts
    resource: https://nodejs.org/api/typescript.html
    title: "Node.js: Modules: TypeScript"
  - id: every
    resource: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
    title: "TypeScript Handbook: Everyday Types"
  - id: generics
    resource: https://www.typescriptlang.org/docs/handbook/2/generics.html
    title: "TypeScript Handbook: Generics"
  - id: utility
    resource: https://www.typescriptlang.org/docs/handbook/utility-types.html
    title: "TypeScript Handbook: Utility Types"
  - id: mapped
    resource: https://www.typescriptlang.org/docs/handbook/2/mapped-types.html
    title: "TypeScript Handbook: Mapped Types"
  - id: cond
    resource: https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
    title: "TypeScript Handbook: Conditional Types"
  - id: tlt
    resource: https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html
    title: "TypeScript Handbook: Template Literal Types"
  - id: fn
    resource: https://www.typescriptlang.org/docs/handbook/2/functions.html
    title: "TypeScript Handbook: More on Functions"
  - id: cls
    resource: https://www.typescriptlang.org/docs/handbook/2/classes.html
    title: "TypeScript Handbook: Classes"
  - id: enums
    resource: https://www.typescriptlang.org/docs/handbook/enums.html
    title: "TypeScript Handbook: Enums"
  - id: tsconfig
    resource: https://www.typescriptlang.org/tsconfig/
    title: "TypeScript: TSConfig Reference"
  - id: ts49
    resource: https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html
    title: "TypeScript 4.9: satisfies"
  - id: modref
    resource: https://www.typescriptlang.org/docs/handbook/modules/reference.html
    title: "TypeScript Handbook: Modules Reference"
  - id: dts
    resource: https://www.typescriptlang.org/docs/handbook/2/type-declarations.html
    title: "TypeScript Handbook: Type Declarations"
  - id: zod
    resource: https://zod.dev/basics
    title: "Zod: Basic usage"
  - id: jsx
    resource: https://www.typescriptlang.org/docs/handbook/jsx.html
    title: "TypeScript Handbook: JSX"
  - id: eslint
    resource: https://registry.npmjs.org/typescript-eslint/8.77.0
    title: "typescript-eslint 8.77.0 package.json"
  - id: compat
    resource: https://www.typescriptlang.org/docs/handbook/type-compatibility.html
    title: "TypeScript Handbook: Type Compatibility"
  - id: narrow
    resource: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
    title: "TypeScript Handbook: Narrowing"
  - id: vite
    resource: https://vite.dev/guide/features.html#transpile-only
    title: "Vite: Transpile Only"
  - id: basics
    resource: https://www.typescriptlang.org/docs/handbook/2/basic-types.html
    title: "TypeScript Handbook: The Basics"
  - id: objects
    resource: https://www.typescriptlang.org/docs/handbook/2/objects.html
    title: "TypeScript Handbook: Object Types"
  - id: isolated
    resource: https://www.typescriptlang.org/tsconfig/#isolatedModules
    title: "TypeScript: isolatedModules"
---

# 한 줄 정의

JavaScript에 타입 문법을 더한 언어로, `tsc`가 실행 전에 타입 오류를 찾고 실행할 때는 타입을 모두 지운 JavaScript만 남는다.

# 핵심 용어

- **Type Erasure**: 컴파일하면 타입 표기가 모두 사라진다. 실행 중에는 아무 검사도 없다.
- **Structural Typing**: 타입의 이름이 아니라 가진 속성으로 맞는지 판단하는 방식.
- **Type Inference**: 적지 않은 타입을 `tsc`가 값을 보고 알아내는 것.
- **Narrowing**: `typeof`, `in` 같은 검사를 지나면 그 안에서 타입이 좁아지는 것.
- **Type Assertion(`as`)**: 확인하지 않고 "이 타입으로 치라"고 말하는 것. 값은 바뀌지 않는다.
- **Discriminated Union**: 모든 경우가 같은 이름의 구분 필드(Discriminant)를 가진 Union.
- **Generics**: 타입을 인자로 받는 함수나 타입.
- **Declaration File(`.d.ts`)**: 구현 없이 타입만 적은 파일.

# 외워둘 숫자

- 최신: TypeScript 7.1 (2026-12-17). Go로 다시 쓴 Native Compiler는 7.0 (2026-07-08)부터[^ts71][^ts70]
- 6.0 (2026-03-23)부터 기본값: `strict: true`, `module: esnext`, `types: []`[^ts60]
- 전체 빌드 속도: 6 대비 보통 8~12배. VS Code 저장소 125.7초 → 10.6초[^ts70]
- 7의 Type Checker worker: 기본 4개 (`--checkers`)[^ts70]
- zod 4: TypeScript 5.5 이상에서 테스트하고 `strict`가 필요하다[^zodi]

# 전체 정리

## 시작하기: 설치와 tsc

프로젝트마다 버전을 고정해서 쓴다. 전역 설치를 쓰면 사람마다 결과가 달라진다.

```bash
npm install -D typescript
npx tsc --init          # tsconfig.json을 만든다
npx tsc --noEmit        # 검사만 한다. 파일을 만들지 않는다
npx tsc --noEmit --watch
```

`tsc`는 두 가지 일을 한다. 타입을 검사하고, 타입을 지운 `.js`를 만든다. 요즘은 뒤의 일을 Bundler에 맡기고 `tsc`는 검사만 시키는 경우가 많다.

| 실행하는 방법 | 타입 검사 | 쓰는 곳 |
|---|---|---|
| `node app.ts` | 안 한다 | 스크립트. `enum`처럼 코드를 만들어야 하는 문법은 안 된다[^node-ts] |
| `npx tsx app.ts` | 안 한다 | 문법 제한 없이 바로 실행 |
| `tsc` 뒤 `node app.js` | 한다 | 라이브러리, 서버 |
| Vite 개발 서버 | 안 한다 | 브라우저 앱 |

기존 JavaScript를 옮길 때는 한 번에 바꾸지 않는다. `allowJs`로 섞어 두고, 많이 불리는 파일부터 `.ts`로 바꾼다. 바꾸는 동안의 `any`는 린트로 개수를 세어 줄여 간다.

## Basic Types, Interface, Type Alias, Union

자주 쓰는 타입은 몇 개 안 된다. `string`, `number`, `boolean`, `string[]`, `[string, number]`(Tuple), `null`, `undefined`, 그리고 값 하나하나가 타입인 **Literal Type**(`"asc" | "desc"`)이다.

```ts
interface Product {
  readonly id: number;      // 재할당하면 TS2540
  name: string;
  memo?: string;            // 없을 수 있다: string | undefined
}
type SortOrder = "asc" | "desc";              // Union
type WithStock = Product & { stock: number }; // Intersection
type PriceById = { [id: string]: number };    // Index Signature
```

| | `interface` | `type` |
|---|---|---|
| 객체 모양 적기 | 된다 | 된다 |
| Union, Tuple, 함수 타입에 이름 붙이기 | 안 된다 | 된다 |
| 늘리기 | `extends` | `&` |
| 같은 이름으로 또 적으면 | 합쳐진다(Declaration Merging) | 오류 |

공식 문서의 기준은 "`type`이 필요해질 때까지 `interface`를 쓴다"다.[^every] 어느 쪽이든 팀에서 하나로 정하면 된다.

- **Union**은 둘 중 하나, **Intersection**은 둘 다를 뜻한다.
- `string`과 `String`은 다르다. 항상 소문자를 쓴다.
- `{}`는 빈 객체가 아니라 "`null`과 `undefined`만 빼고 전부"다. 빈 객체는 `Record<string, never>`로 적는다.
- `noUncheckedIndexedAccess`를 켜지 않으면 `arr[0]`이 비어 있을 수 있다는 것을 알려 주지 않는다.

## Generics

함수가 받은 타입을 그대로 돌려줘야 할 때 쓴다. `any`로 받으면 타입이 사라지고, Generics로 받으면 이어진다.[^generics]

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([1, 2]);   // number | undefined

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const products = [{ id: 1, name: "키보드" }];
pluck(products, "name");   // string[]
pluck(products, "nmae");
// error TS2345: Argument of type '"nmae"' is not assignable to parameter of type '"id" | "name"'.
```

| 문법 | 뜻 |
|---|---|
| `<T>` | 부를 때 정해지는 타입 |
| `T extends X` | X를 만족하는 것만 받는다(Constraint) |
| `T = unknown` | 적지 않으면 쓸 기본값 |
| `keyof T` | T의 속성 이름들의 Union |
| `T[K]` | T에서 K 속성의 타입(Indexed Access) |

API 응답처럼 겉모양이 같은 것에 잘 맞는다: `interface Page<T> { items: T[]; total: number }`.

Type Parameter가 **한 번만** 나오면 대개 필요 없다. `function log<T>(x: T): void`는 `unknown`으로 충분하다. 두 곳을 이어 줄 때만 쓴다. Java와 달리 실행 중에 `T`를 알아낼 방법은 전혀 없다. `new T()`도 안 된다.

## Utility Types

이미 있는 타입에서 새 타입을 뽑는다. 손으로 다시 적으면 원본이 바뀔 때 어긋난다.[^utility]

| 타입 | 결과 | 쓰는 곳 |
|---|---|---|
| `Partial<T>` | 전부 선택 | 일부 수정(PATCH) |
| `Required<T>` | 전부 필수 | 기본값을 채운 뒤의 설정 |
| `Readonly<T>` | 전부 읽기 전용 | 고치지 않겠다는 약속 |
| `Pick<T, K>` / `Omit<T, K>` | 골라 담기 / 빼기 | 목록용 요약, 등록용 입력 |
| `Record<K, V>` | K마다 V | 상태별 색, 상태별 문구 |
| `Exclude` / `Extract` | Union에서 빼기 / 고르기 | 일부 상태만 받기 |
| `NonNullable<T>` | `null`, `undefined` 빼기 | 확인한 뒤의 값 |
| `ReturnType<F>` / `Parameters<F>` | 함수의 결과 / 인자 | 라이브러리가 타입을 안 내줄 때 |
| `Awaited<T>` | Promise를 벗긴 타입 | `async` 함수의 결과 |

```ts
interface Product { id: number; name: string; price: number; memo?: string }
type Draft = Omit<Product, "id">;   // 등록: id는 서버가 만든다
type Patch = Partial<Draft>;        // 수정: 바꿀 것만

const patch: Patch = { price: 1 };
const draft: Draft = { name: "키보드" };
// error TS2741: Property 'price' is missing in type '{ name: string; }' but required in type 'Draft'.
```

`Omit`의 둘째 인자는 오타를 잡지 않는다. `Omit<Product, "idd">`도 통과한다. `Partial`과 `Readonly`는 **첫 단계에만** 적용된다. 그리고 `Readonly`는 실행 중에 막지 않는다. 막으려면 `Object.freeze`가 따로 필요하다.

## Mapped, Conditional, Template Literal Types

앞의 Utility Types를 만드는 재료다. 앱 코드에서 직접 쓸 일은 드물고, 라이브러리 타입을 읽을 때 필요하다.

| 종류 | 하는 일 | 모양 |
|---|---|---|
| **Mapped Types** | 속성을 하나씩 돌며 바꾼다[^mapped] | `{ [K in keyof T]: ... }` |
| **Conditional Types** | 타입으로 `if`를 쓴다[^cond] | `T extends U ? X : Y` |
| `infer` | 조건 안에서 일부를 꺼낸다 | `T extends (infer E)[] ? E : never` |
| **Template Literal Types** | 문자열 모양을 타입으로 적는다[^tlt] | `` `/orders/${number}` `` |

```ts
type ElementOf<T> = T extends (infer E)[] ? E : never;
type Name = ElementOf<string[]>;                 // string

type Getters<T> = {
  [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K];
};
const g: Getters<{ name: string; price: number }> = {
  getName: () => "키보드",
  getPrice: () => 1,
};

type Route = `/orders/${number}`;
const route: Route = "/orders/abc";
// error TS2322: Type '"/orders/abc"' is not assignable to type '`/orders/${number}`'.
```

Conditional Types에 Union을 넣으면 **하나씩 나눠** 계산한다(Distributive). 나누기 싫으면 `[T] extends [U]`처럼 대괄호로 감싼다.

조심할 것은 읽기 어려움이다. 두 겹 넘게 쌓이면 이름을 붙여 나누거나, 차라리 타입을 손으로 적는다. 타입을 푸는 데 시간이 걸려 편집기도 느려진다.

## Function과 Class

함수는 인자에 타입을 적고, 반환 타입은 밖으로 내보내는 함수에만 적는다. 인자 타입을 빼면 `strict`에서 `TS7006: Parameter 'x' implicitly has an 'any' type`이 난다.

**Overload**는 부르는 모양마다 결과가 다를 때 쓴다.[^fn] 위에 모양을 적고, 맨 아래에 구현을 하나 둔다.

```ts
function parse(value: string): Date;
function parse(value: number): Date;
function parse(value: string | number): Date { return new Date(value); }
parse(true); // error TS2769: No overload matches this call.
```

위 예처럼 결과 타입이 같으면 Overload 대신 Union 인자 하나로 충분하다.

`class`에는 `private`, `protected`, `readonly`, `abstract`, `implements`가 있다.[^cls]

| | `private items` | `#items` |
|---|---|---|
| 누가 막나 | `tsc` | JavaScript 엔진 |
| 실행 중에 | 그냥 보인다 | 보이지 않는다 |
| `(cart as any).items` | 읽힌다 | 읽히지 않는다 |

- 진짜로 숨겨야 하면 `#`을 쓴다.
- `constructor(private readonly items: Item[])`처럼 인자에서 필드를 만드는 Parameter Properties는 타입만 지워서는 돌지 않는다. Node.js로 바로 돌릴 코드에서는 쓰지 않는다.
- `implements`는 모양이 맞는지 검사만 한다. Structural Typing이라 적지 않아도 맞으면 넘길 수 있다.
- `catch (e)`의 `e`는 `unknown`이다. `e instanceof Error`로 확인하고 쓴다.

## enum, as const, satisfies

정해진 값 몇 개를 다룰 때 방법이 셋이다.

| | 실행 중에 | 타입만 지워도 도나 | 추천 |
|---|---|---|---|
| Literal Union `"ADMIN" \| "USER"` | 아무것도 없다 | 돈다 | 기본 |
| `as const` 객체 | 평범한 객체 | 돈다 | 목록을 돌거나 이름이 필요할 때 |
| `enum` | 객체가 만들어진다 | **안 돈다** | 이미 쓰는 코드 |

```ts
const ROLE = { Admin: "ADMIN", User: "USER" } as const;
type Role = (typeof ROLE)[keyof typeof ROLE];   // "ADMIN" | "USER"
const role: Role = "GUEST";
// error TS2322: Type '"GUEST"' is not assignable to type 'Role'.
```

`enum`은 타입이 아니라 **코드를 만드는 문법**이다. 숫자 `enum`은 `Old[0]` 같은 거꾸로 찾기 속성까지 생겨 `Object.keys`에 섞여 나온다.[^enums] Node.js로 바로 돌리면 `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`가 난다. 새 프로젝트는 `erasableSyntaxOnly`를 켜서 `enum`과 Parameter Properties를 막아 둘 수 있다.[^tsconfig]

**`satisfies`**는 "이 타입을 만족하는지 검사하되, 값의 구체적인 타입은 그대로 두라"는 뜻이다.[^ts49]

```ts
type Colors = Record<"ok" | "bad", string | number[]>;

const a: Colors = { ok: "green", bad: [255, 0, 0] };
a.ok.toUpperCase();   // error TS2339: string | number[] 라서 안 된다

const b = { ok: "green", bad: [255, 0, 0] } satisfies Colors;
b.ok.toUpperCase();   // 된다. string인 것을 안다. 키 오타도 잡는다
```

설정 객체에는 `as const`와 `satisfies`를 함께 쓴다.

## tsconfig: strict와 주요 옵션

`strict` 하나가 여러 검사를 묶어 켠다. 6.0부터 기본이 켜짐이다.[^ts60] 가장 중요한 것은 `null`을 따지는 `strictNullChecks`와 `any`가 저절로 생기지 않게 하는 `noImplicitAny`다.

| 옵션 | 하는 일 | 권장 |
|---|---|---|
| `strict` | 엄격한 검사 묶음 | 켠다 |
| `noUncheckedIndexedAccess` | `arr[0]`에 `undefined`를 붙인다 | 새 프로젝트면 켠다. `strict`에 **없다** |
| `exactOptionalPropertyTypes` | `memo?`에 `undefined`를 직접 넣는 것을 막는다 | 새 프로젝트면 켠다 |
| `isolatedModules` | 파일 하나씩 Transpile할 수 있는 코드만 허용 | Bundler를 쓰면 켠다 |
| `verbatimModuleSyntax` | `import type`을 구분해 적게 한다 | 켠다 |
| `skipLibCheck` | `.d.ts`끼리의 검사를 건너뛴다 | 대개 켠다. 충돌을 숨길 수 있다 |
| `types` | 전역으로 넣을 `@types` 목록 | 필요한 것만 적는다 |
| `target` / `lib` | 어떤 문법으로 내보내나 / 어떤 API가 있나 | 지원할 환경에 맞춘다 |

브라우저 앱의 시작점은 이 정도다.

```json
{
  "compilerOptions": {
    "target": "es2023",
    "lib": ["es2023", "dom"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

`target`을 낮춰도 **API는 채워지지 않는다**. 문법만 바꾼다. 오래된 브라우저에 `toSorted`가 없으면 Polyfill이 따로 필요하다. 옛 프로젝트에 `strict`를 켤 때는 묶음 안의 검사를 하나씩 켜며 고친다.

## Module Resolution과 Declaration File

`import "x"`를 보고 어느 파일의 타입을 읽을지 정하는 규칙이 **Module Resolution**이다. 실제로 코드를 돌리는 쪽에 맞춘다.[^modref]

| `moduleResolution` | 쓰는 곳 | 상대 경로 확장자 |
|---|---|---|
| `bundler` | Vite 같은 Bundler | 안 적어도 된다 |
| `nodenext` | Node.js에서 바로 도는 코드, 라이브러리 | ESM이면 적어야 한다 |
| `node` / `node10` | 옛 설정 | 7.0에서 없어졌다[^ts70] |

`nodenext`에서 확장자를 빼면 `TS2835`가 난다. `./cart.ts`를 가리킬 때도 `./cart.js`라고 적는다. 실행할 때 있는 파일 이름이기 때문이다.

`paths`로 만든 **Path Alias**(`@/cart`)는 **타입 검사에만** 통한다. Bundler나 Node.js에도 같은 alias를 따로 알려 줘야 한다.

**Declaration File**은 `.d.ts`로 끝나고 타입만 있다.[^dts] `tsc --declaration`이 만들어 준다.

```ts
export interface Item {
    price: number;
    qty: number;
}
export declare function total(items: Item[]): number;
```

타입이 없는 패키지를 만나면 이 순서로 한다.

1. 패키지 안에 `.d.ts`가 있는지 본다.
2. `npm i -D @types/패키지`를 찾는다. 전역을 쓰는 것이면 `types`에도 적는다.
3. 없으면 쓰는 함수만 직접 적는다.

```ts
// types/legacy.d.ts
declare module "old-chart" { export function draw(id: string): void; }
declare global { interface Window { __APP_VERSION__: string } }
export {};
```

`.d.ts`는 약속일 뿐이다. 실제 구현과 달라도 `tsc`는 모른다.

## Runtime Validation: zod

경계에서 검증하는 이유는 5~6단계에서 다뤘다. 여기서는 자주 쓰는 기능만 본다.[^zod]

```ts
import { z } from "zod";

const Query = z.object({
  page: z.coerce.number().int().min(1).default(1),
  sort: z.enum(["new", "price"]).optional(),
});
type Query = z.infer<typeof Query>;

console.log(Query.parse({ page: "3" }), Query.parse({}));
// { page: 3 } { page: 1 }
```

| 하려는 일 | 방법 |
|---|---|
| 틀리면 예외를 던진다 | `parse` → `ZodError` |
| 결과로 받아 나눠 처리한다 | `safeParse` → `success`로 Narrowing |
| 문자열을 숫자로 바꿔 받는다 | `z.coerce.number()` |
| 여러 상태 중 하나 | `z.discriminatedUnion("status", [...])` |
| 직접 만든 규칙 | `.refine(fn)` |
| 모르는 필드 | `z.object`는 버리고, `z.strictObject`는 거절한다 |

- 응답을 받는 함수 **한 곳**에서 검증한다. 화면마다 하지 않는다.
- 서버가 필드를 **더하는** 것은 괜찮다. 모르는 필드는 버려진다. 그래서 응답에는 `strictObject`를 쓰지 않는다.
- 목록이 아주 크면 검증 시간이 보일 수 있다. 필요한 필드만 스키마에 적는다.
- 화면에서 한 검증은 사용자를 돕는 것이다. 서버도 자기 경계에서 다시 검증한다. [Pydantic](pydantic.md)이 그 일을 한다.

서버의 OpenAPI 명세에서 타입을 만드는 방법은 [OpenAPI와 Swagger](openapi-swagger.md)에 있다.

## React에서 쓰기

파일은 `.tsx`로 만들고 `"jsx": "react-jsx"`를 켠다.[^jsx] 대부분은 Props에 타입을 적는 것으로 끝난다.

```tsx
import { useRef, useState, type ComponentProps, type ReactNode } from "react";

type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "danger" };
function Button({ variant = "primary", ...rest }: ButtonProps) {
  return <button data-variant={variant} {...rest} />;
}

type ListProps<T> = { items: T[]; render: (item: T) => ReactNode };
function List<T extends { id: number }>({ items, render }: ListProps<T>) {
  return <ul>{items.map((item) => <li key={item.id}>{render(item)}</li>)}</ul>;
}
```

`<Button variant="big">`은 `TS2322: Type '"big"' is not assignable to type '"danger" | "primary" | undefined'`가 난다.

| 자리 | 적는 법 |
|---|---|
| 처음에 비어 있는 State | `useState<Order \| null>(null)` |
| 처음 값이 있는 State | 적지 않는다. Inference에 맡긴다 |
| DOM Ref | `useRef<HTMLInputElement>(null)` |
| Event Handler를 따로 뺄 때 | `React.ChangeEvent<HTMLInputElement>` |
| 자식 | `children: ReactNode` |
| 원래 태그의 Props를 이어받기 | `ComponentProps<"button">` |

- JSX 안에 바로 적은 Handler는 `e`의 타입을 알아낸다. 적지 않아도 된다.
- 함께 쓸 수 없는 Props는 Discriminated Union으로 적는다. 링크면 `href`가, 버튼이면 `onClick`이 필수가 되게 할 수 있다.
- `useState<Order>({} as Order)`는 빈 객체를 주문이라고 속이는 것이다. `null`로 시작한다.

컴포넌트 자체는 [React](react.md) 레슨에서 다룬다.

## Build와 Type Check 분리, Lint

Bundler가 검사하지 않는 이유는 10단계에서 다뤘다. `package.json`에는 이렇게 나눠 둔다.

```json
{
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "build": "npm run typecheck && vite build"
  }
}
```

| 도구 | 잡는 것 |
|---|---|
| `tsc` | 타입이 안 맞는 코드 |
| typescript-eslint | 타입은 맞지만 위험한 코드 |
| 테스트 | 계산이 틀린 코드 |

typescript-eslint에서 가장 쓸모 있는 규칙은 `no-floating-promises`다. 타입 정보를 쓰는 `recommendedTypeChecked` 설정에 들어 있다. `await`를 빠뜨린 `save();`를 "Promises must be awaited…"라고 잡는다. `tsc`는 이것을 오류로 보지 않는다. `no-explicit-any`는 `any`를 새로 적는 것을 막는다.

검사가 느리면 순서대로 본다.

1. 버전을 7로 올린다. 가장 효과가 크다.
2. `types`에 필요한 것만 적고 `skipLibCheck`를 켠다.
3. `incremental`로 지난 결과를 다시 쓴다.
4. 저장소가 크면 Project References로 나눠 `tsc -b`로 바뀐 것만 검사한다.
5. `tsc --extendedDiagnostics`로 어디에 시간이 드는지 본다.

메모리가 작은 CI에서는 `--checkers`를 줄인다. worker마다 메모리를 따로 쓴다.[^ts70]

## TypeScript 6과 7: Native Compiler

7.0은 컴파일러를 JavaScript에서 **Go로 옮긴** 판이다. 언어는 같고 속도가 다르다. 기계어로 돌고 여러 스레드를 쓴다.[^ts70]

| 저장소 | 6 | 7 | 배수 |
|---|---|---|---|
| VS Code | 125.7초 | 10.6초 | 11.9배 |
| Sentry | 139.8초 | 15.7초 | 8.9배 |
| Playwright | 12.8초 | 1.47초 | 8.7배 |

6.0은 7로 건너가는 다리다. 옛 옵션을 경고로 알리고, 7.0은 오류로 막는다.[^ts60]

| 바뀐 것 | 할 일 |
|---|---|
| `types` 기본이 `[]` | `"types": ["node"]`처럼 적는다. `process`를 못 찾는다는 오류가 이것이다 |
| `rootDir` 기본이 `tsconfig.json` 자리 | `"rootDir": "./src"`를 적는다. `dist/src/`가 생기면 이것이다 |
| `baseUrl` 없어짐 | `paths`를 상대 경로로 고친다 |
| `moduleResolution: node` 없어짐 | `bundler`나 `nodenext`로 바꾼다 |
| `target: es5` 없어짐 | 다른 Transpiler를 쓴다 |

옮기는 순서: 5.x → 6.0에서 경고를 모두 없앤다 → 7로 올린다. 6.0에서 `"ignoreDeprecations": "6.0"`으로 덮으면 7에서 막힌다.

**주변 도구**가 걸림돌이다. 7.0에는 다른 도구가 부를 API가 없었고, 7.1에서 새 API가 나왔다.[^ts71] 2026년 12월 현재 typescript-eslint 8.77은 아직 `typescript <6.1.0`만 받는다.[^eslint] 그동안은 둘을 함께 설치한다.

```json
{
  "devDependencies": {
    "@typescript/native": "npm:typescript@^7.1.2",
    "typescript": "npm:@typescript/typescript6@^6.0.2"
  }
}
```

이렇게 하면 `npx tsc -v`는 `7.1.2`, `npx tsc6 -v`는 `6.0.3`이고, ESLint는 6의 API로 돈다. 직접 설치해 확인했다.

## 더 깊이

- **Decorators**: 클래스와 메서드에 붙이는 `@이름`. 표준과 옛 실험 문법이 다르다. [공식 문서](https://www.typescriptlang.org/docs/handbook/decorators.html)
- **Declaration Merging**: 같은 이름의 `interface`와 모듈 타입을 늘리는 규칙. [공식 문서](https://www.typescriptlang.org/docs/handbook/declaration-merging.html)
- **Project References**: 큰 저장소를 나눠 빌드한다. [공식 문서](https://www.typescriptlang.org/docs/handbook/project-references.html)
- **Variance**: Generics에서 `Dog[]`를 `Animal[]`에 넣어도 되는지의 규칙. [공식 문서](https://www.typescriptlang.org/docs/handbook/2/generics.html#variance-annotations)
- **라이브러리 배포**: `package.json`의 `exports`와 `.d.ts`를 맞추는 방법. [공식 문서](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html)
- **JSDoc으로 쓰기**: `.js` 파일에 주석으로 타입을 적고 `checkJs`로 검사한다. [공식 문서](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- **Compiler API**: 7.1에서 새로 나온, 컴파일러를 부르는 API. [발표 글](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

# 면접 질문

## TypeScript를 쓰면 무엇이 좋고, 무엇은 못 막나요?

없는 속성, 빠진 `null` 처리, 잘못된 인자를 실행 전에 찾는다. 이름을 바꾸거나 필드를 지울 때 고칠 곳을 `tsc`가 모두 알려 주는 것이 가장 크다.

못 막는 것은 바깥에서 온 값이다. 타입은 실행할 때 지워지므로 API 응답이 다르게 와도 모른다. 그래서 경계에서 zod 같은 스키마로 검증한다.

## any와 unknown의 차이는요?

둘 다 아무 값이나 받는다. `any`는 그 뒤의 검사를 전부 끄고, 거기서 꺼낸 값까지 `any`로 만든다. `unknown`은 확인하기 전에는 쓸 수 없게 한다.

바깥에서 온 값과 `catch`의 오류는 `unknown`으로 받아 Narrowing을 하거나 스키마로 검증한다.

## interface와 type은 어떻게 골라 쓰나요?

객체 모양은 둘 다 된다. Union, Tuple, Mapped Types에는 `type`만 된다. `interface`는 같은 이름으로 다시 적으면 합쳐져서 라이브러리 타입을 늘릴 때 쓴다.[^every]

객체는 `interface`, 나머지는 `type`처럼 기준 하나를 정하고, 팀 규칙이 있으면 그것을 따른다.

## Structural Typing이 뭔가요? Java와 어떻게 다른가요?

타입의 이름이 아니라 가진 속성으로 맞는지 본다.[^compat] `implements`를 적지 않아도 필요한 속성이 있으면 넘길 수 있다. Java는 이름과 상속 관계로 본다.

편하지만 `MemberId`와 `ProductId`가 둘 다 `number`면 바꿔 넣어도 모른다. 구분이 중요하면 Branded Type을 쓴다.

## Discriminated Union은 언제 쓰나요?

경우마다 가진 값이 다를 때 쓴다. 불러오는 중, 성공, 실패를 `status`로 구분하면 성공일 때만 `data`가 있다. Optional 필드 여러 개로 적었을 때 생기는 Impossible State가 없어진다.

`default`에 `satisfies never`를 두면 새 경우를 더했을 때 고치지 않은 `switch`를 `tsc`가 찾아 준다.[^narrow]

## 빌드는 성공했는데 타입 오류가 있을 수 있나요?

있다. Vite 같은 Bundler는 파일마다 타입을 지우기만 하고 검사하지 않는다.[^vite] Node.js가 `.ts`를 바로 돌릴 때도 같다.

그래서 CI에서 `tsc --noEmit`을 따로 돌려 실패하면 배포를 막는다.

# 최신 동향

- **TypeScript 6.0 (2026-03-23)**: `strict`가 기본으로 켜지고 `types`가 `[]`가 됐다. `baseUrl`, `target: es5`, `moduleResolution: node`는 없어질 예정으로 표시됐다.[^ts60]
- **TypeScript 7.0 (2026-07-08)**: Go로 옮긴 Native Compiler가 정식판이 됐다. 전체 빌드가 보통 8~12배 빨라졌다. 6.0에서 경고하던 옵션은 오류가 된다.[^ts70]
- **TypeScript 7.1 (2026-12-17)**: 도구가 쓸 새 API와 Vue, Svelte 같은 파일을 읽게 하는 Content Mapper가 들어왔다. `target: es2026`도 된다.[^ts71]
- **타입만 지우고 바로 실행**: Node.js의 Type Stripping이 안정 단계가 됐다.[^node-ts] 추론: 코드를 만들어 내는 `enum`과 Parameter Properties는 새 코드에서 점점 줄어들 것이다.

# 이어지는 레슨

## 먼저

- [JavaScript](javascript.md): 타입을 지우고 남는 언어. 참조, `this`, 비동기

## 다음

- [React](react.md): Props와 State에 타입을 쓰는 자리
- [OpenAPI와 Swagger](openapi-swagger.md): 서버 명세에서 타입을 만드는 방법
- [Pydantic](pydantic.md): 서버 쪽 경계에서 하는 Runtime Validation
- [Vite](vite.md): 검사 없이 빠르게 Transpile하는 Bundler
- [Java](java.md): 실행 중에도 타입이 남는 언어와 견주기

[^ts71]: Announcing TypeScript 7.1
[^ts70]: Announcing TypeScript 7.0
[^ts60]: Announcing TypeScript 6.0
[^zodi]: Zod: Intro
[^node-ts]: Node.js: Modules: TypeScript
[^every]: TypeScript Handbook: Everyday Types
[^generics]: TypeScript Handbook: Generics
[^utility]: TypeScript Handbook: Utility Types
[^mapped]: TypeScript Handbook: Mapped Types
[^cond]: TypeScript Handbook: Conditional Types
[^tlt]: TypeScript Handbook: Template Literal Types
[^fn]: TypeScript Handbook: More on Functions
[^cls]: TypeScript Handbook: Classes
[^enums]: TypeScript Handbook: Enums
[^tsconfig]: TypeScript: TSConfig Reference
[^ts49]: TypeScript 4.9: satisfies
[^modref]: TypeScript Handbook: Modules Reference
[^dts]: TypeScript Handbook: Type Declarations
[^zod]: Zod: Basic usage
[^jsx]: TypeScript Handbook: JSX
[^eslint]: typescript-eslint 8.77.0 package.json
[^compat]: TypeScript Handbook: Type Compatibility
[^narrow]: TypeScript Handbook: Narrowing
[^vite]: Vite: Transpile Only
[^basics]: TypeScript Handbook: The Basics
[^objects]: TypeScript Handbook: Object Types
[^isolated]: TypeScript: isolatedModules
