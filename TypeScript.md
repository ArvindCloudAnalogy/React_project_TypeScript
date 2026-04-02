**TypeScript**

_Complete Developer Documentation_

From Beginner to Advanced

Real-World Examples · React Integration · API & Forms

**2024 Edition**

# 1\. TypeScript Introduction

TypeScript is a strongly-typed superset of JavaScript developed by Microsoft. It compiles to plain JavaScript and runs anywhere JS runs — browsers, Node.js, mobile apps, and more. TypeScript adds static types, interfaces, generics, and modern tooling to help you catch errors at compile time, not at runtime.

## Why TypeScript?

*   Catch bugs before they ship — type errors surface at compile time
*   Superior IDE support — autocomplete, refactoring, go-to-definition
*   Self-documenting code — types act as inline documentation
*   Scalable — essential for large codebases and team projects
*   100% JavaScript compatible — adopt it gradually in any existing project

## Installing TypeScript

| Terminal |
| --- |
| # Install TypeScript globally |
| npm install -g typescript |
|  |
| # Verify installation |
| tsc --version # e.g. Version 5.4.0 |
|  |
| # Initialize a project |
| npm init -y |
| npm install --save-dev typescript ts-node @types/node |
| npx tsc --init # creates tsconfig.json |

## tsconfig.json — Key Settings

| tsconfig.json |
| --- |
| { |
| "compilerOptions": { |
| "target": "ES2020", // JS version to compile to |
| "module": "commonjs", // Module system |
| "strict": true, // Enable ALL strict checks |
| "outDir": "./dist", // Output folder |
| "rootDir": "./src", // Source folder |
| "esModuleInterop": true, // Better import compatibility |
| "resolveJsonModule": true, // Import JSON files |
| "declaration": true // Generate .d.ts files |
| }, |
| "include": ["src/**/*"], |
| "exclude": ["node_modules", "dist"] |
| } |

_💡 Always enable "strict": true — it enables strictNullChecks, noImplicitAny, and more. Start strict from day one._

## Your First TypeScript File

| src/hello.ts |
| --- |
| function greet(name: string): string { |
| return `Hello, ${name}! Welcome to TypeScript.`; |
| } |
|  |
| const message: string = greet("Developer"); |
| console.log(message); |
| // Output: Hello, Developer! Welcome to TypeScript. |
| Terminal |
| --- |
| npx ts-node src/hello.ts # Run directly |
| tsc && node dist/hello.js # Compile then run |

# 2\. Basic Types

TypeScript provides a rich type system. Every variable, parameter, and return value can be annotated with a type using the colon syntax: variableName: type.

## Primitive Types

| primitives.ts |
| --- |
| // string — any text |
| let username: string = "Alice"; |
| let greeting: string = `Hello ${username}`; |
|  |
| // number — integers and floats (no separate int/float) |
| let age: number = 28; |
| let price: number = 19.99; |
| let hex: number = 0xff; |
|  |
| // boolean |
| let isActive: boolean = true; |
| let hasPermission: boolean = false; |
|  |
| // null and undefined |
| let nothing: null = null; |
| let notSet: undefined = undefined; |
|  |
| // bigint — for very large integers |
| let bigNum: bigint = 9007199254740991n; |
|  |
| // symbol — unique identifiers |
| const sym: symbol = Symbol("id"); |

## Special Types

| special-types.ts |
| --- |
| // any — disables type checking (use sparingly!) |
| let anything: any = 42; |
| anything = "now a string"; // no error — dangerous! |
|  |
| // unknown — safe version of any (must check type before use) |
| let userInput: unknown = fetchFromAPI(); |
| if (typeof userInput === "string") { |
| console.log(userInput.toUpperCase()); // safe |
| } |
|  |
| // never — a value that never occurs |
| function throwError(msg: string): never { |
| throw new Error(msg); |
| } |
|  |
| // void — functions that return nothing |
| function logMessage(msg: string): void { |
| console.log(msg); |
| } |

## Arrays & Object Types (Quick Look)

| arrays-objects.ts |
| --- |
| // Arrays |
| let fruits: string[] = ["apple", "mango", "banana"]; |
| let scores: Array<number> = [95, 87, 92]; |
|  |
| // Inline Object type |
| let user: { name: string; age: number; email: string } = { |

| name: "Alice", |
| age: 28, |
| email: "alice@example.com" |
| }; |

_💡 Prefer unknown over any. Unlike any, TypeScript forces you to verify the type of unknown values before operating on them._

# 3\. Type Inference

TypeScript is smart enough to figure out types from your code without explicit annotations. This is called type inference. You do NOT need to annotate every variable — TypeScript infers types automatically when values are assigned.

## How Inference Works

| ❌ Redundant (not wrong, but noisy) | ✅ Inferred (preferred) |
| --- | --- |
| let name: string = "Alice";let count: number = 0;let flag: boolean = true;let nums: number[] = [1, 2, 3]; | let name = "Alice"; // stringlet count = 0; // numberlet flag = true; // booleanlet nums = [1, 2, 3]; // number[] |

## When to Annotate Explicitly

| when-to-annotate.ts |
| --- |
| // 1. Function parameters — ALWAYS annotate |
| function add(a: number, b: number): number { |
| return a + b; |
| } |
|  |
| // 2. Variable declared without initial value |
| let status: string; // no initial value — must annotate |
| status = "active"; |
|  |
| // 3. When inference would be too wide |
| let direction = "left"; // inferred as string (too wide) |
| let direction2: "left" | "right" = "left"; // literal type (better) |
|  |
| // 4. Return types on exported functions (best practice) |
| export function getUser(id: number): User { |
| return db.find(id); |
| } |

## Contextual Typing

| contextual.ts |
| --- |
| // TypeScript infers types from context |
| const numbers = [1, 2, 3, 4, 5]; |
|  |
| // TypeScript knows `n` is a number from the array type |
| const doubled = numbers.map(n => n * 2); |
|  |
| // Event handlers — TypeScript knows the event type |
| document.addEventListener("click", (event) => { |
| console.log(event.clientX); // inferred as MouseEvent |
| }); |

_💡 Annotate function parameters and return types explicitly for public APIs. Let TypeScript infer the rest — your code stays clean and readable._

# 4\. Functions

Functions in TypeScript can have typed parameters, return types, optional and default parameters, rest parameters, and overloads. This makes your functions self-documenting and prevents a whole class of bugs.

## Function Signatures

| functions.ts |
| --- |
| // Named function with types |
| function multiply(a: number, b: number): number { |
| return a * b; |
| } |
|  |
| // Arrow function |
| const divide = (a: number, b: number): number => a / b; |
|  |
| // Optional parameter (use ?) |
| function createUser(name: string, role?: string): string { |
| return `${name} — ${role ?? "user"}`; |
| } |
| createUser("Alice"); // "Alice — user" |
| createUser("Alice", "admin"); // "Alice — admin" |
|  |
| // Default parameter |
| function greet(name: string, greeting: string = "Hello"): string { |
| return `${greeting}, ${name}!`; |
| } |

## Rest Parameters & Function Types

| rest-fn-types.ts |
| --- |
| // Rest parameters |
| function sum(...numbers: number[]): number { |
| return numbers.reduce((acc, n) => acc + n, 0); |
| } |
| sum(1, 2, 3, 4, 5); // 15 |
|  |
| // Function as a type |
| type MathOperation = (a: number, b: number) => number; |
|  |
| const add: MathOperation = (a, b) => a + b; |
| const subtract: MathOperation = (a, b) => a - b; |
|  |
| // Higher-order function |
| function applyOperation(a: number, b: number, op: MathOperation): number { |
| return op(a, b); |
| } |
| applyOperation(10, 5, add); // 15 |
| applyOperation(10, 5, subtract); // 5 |

## Real-World: API Request Handler

| api-handler.ts |
| --- |
| interface RequestOptions { |
| method?: "GET" | "POST" | "PUT" | "DELETE"; |
| headers?: Record<string, string>; |
| body?: unknown; |
| } |
|  |
| async function apiRequest<T>( |
| url: string, |
| options: RequestOptions = {} |
| ): Promise<T> { |
| const { method = "GET", headers = {}, body } = options; |
| const res = await fetch(url, { |
| method, |
| headers: { "Content-Type": "application/json", ...headers }, |
| body: body ? JSON.stringify(body) : undefined, |
| }); |
| if (!res.ok) throw new Error(`HTTP ${res.status}`); |
| return res.json() as Promise<T>; |
| } |
|  |
| // Usage |
| const users = await apiRequest<User[]>("/api/users"); |

# 5\. Objects

Objects in TypeScript can be typed using inline type annotations, interfaces, or type aliases. You can mark properties as optional, readonly, or use index signatures for dynamic keys.

## Object Types

| objects.ts |
| --- |
| // Inline object type |
| let product: { |
| id: number; |
| name: string; |
| price: number; |
| inStock: boolean; |
| } = { id: 1, name: "Laptop", price: 999, inStock: true }; |
|  |
| // Optional property with ? |
| let config: { |
| host: string; |
| port?: number; // optional — may be undefined |
| } = { host: "localhost" }; |
|  |
| // Readonly property |
| let point: { readonly x: number; readonly y: number } = { x: 10, y: 20 }; |
| // point.x = 5; // Error! Cannot assign to readonly property |

## Index Signatures

| index-signatures.ts |
| --- |
| // Dictionary / map-like objects |
| type StringMap = { [key: string]: string }; |
|  |
| const headers: StringMap = { |
| "Content-Type": "application/json", |
| "Authorization": "Bearer token123", |
| }; |
|  |
| // Mixed — fixed keys + dynamic keys |
| type UserRoles = { |
| id: number; |
| [permission: string]: string | number; |
| }; |

## Real-World: Product Catalog

| product-catalog.ts |
| --- |
| type Category = "electronics" | "clothing" | "food"; |
|  |
| type Product = { |
| readonly id: string; |
| name: string; |
| description?: string; |
| price: number; |
| category: Category; |
| tags: string[]; |
| metadata: Record<string, string | number>; |
| }; |
|  |
| function createProduct(data: Omit<Product, "id">): Product { |
| return { id: crypto.randomUUID(), ...data }; |
| } |
|  |
| const laptop = createProduct({ |
| name: "MacBook Pro", |
| price: 1999, |
| category: "electronics", |
| tags: ["apple", "laptop", "pro"], |
| metadata: { weight: 1.4, warranty: "1 year" }, |
| }); |

# 6\. Interfaces

Interfaces define the shape of objects, classes, and functions. They are one of the most powerful features of TypeScript — they enable structural typing, which means any object with the right shape satisfies an interface, regardless of its class.

## Defining & Implementing Interfaces

| interfaces.ts |
| --- |
| interface User { |
| id: number; |
| name: string; |
| email: string; |
| role: "admin" | "editor" | "viewer"; |
| createdAt: Date; |
| avatar?: string; // optional |
| } |
|  |
| // Any object matching the shape satisfies the interface |
| const alice: User = { |
| id: 1, |
| name: "Alice", |
| email: "alice@example.com", |
| role: "admin", |
| createdAt: new Date(), |
| }; |

## Interface Extension

| interface-extends.ts |
| --- |
| interface BaseEntity { |
| id: string; |
| createdAt: Date; |
| updatedAt: Date; |
| } |
|  |
| interface Product extends BaseEntity { |
| name: string; |
| price: number; |
| } |
|  |
| interface DigitalProduct extends Product { |
| downloadUrl: string; |
| fileSize: number; |
| } |
|  |
| // DigitalProduct has: id, createdAt, updatedAt, name, price, |
| // downloadUrl, fileSize |

## Interface Merging (Declaration Merging)

| declaration-merging.ts |
| --- |
| // TypeScript merges multiple declarations of the same interface |
| // This is very useful for extending third-party types |
|  |
| interface Window { |
| myAnalytics: AnalyticsSDK; |
| } |
|  |
| // Now window.myAnalytics is typed everywhere |
| window.myAnalytics.track("page_view"); |

## Real-World: Repository Pattern

| repository.ts |
| --- |
| interface Repository<T, ID> { |
| findById(id: ID): Promise<T | null>; |
| findAll(filter?: Partial<T>): Promise<T[]>; |
| create(data: Omit<T, "id">): Promise<T>; |
| update(id: ID, data: Partial<T>): Promise<T>; |
| delete(id: ID): Promise<void>; |
| } |
|  |
| class UserRepository implements Repository<User, number> { |
| async findById(id: number) { /* ... */ return null; } |
| async findAll(filter?: Partial<User>) { return []; } |
| async create(data: Omit<User, "id">) { /* ... */ } |
| async update(id: number, data: Partial<User>) { /* ... */ } |
| async delete(id: number) { /* ... */ } |
| } |

# 7\. Type Aliases

Type aliases let you give a name to any type — primitives, unions, intersections, tuples, or complex objects. Unlike interfaces, type aliases cannot be reopened or merged, but they are more flexible.

## Basic Type Aliases

| type-aliases.ts |
| --- |
| // Primitive alias |
| type UserID = string; |
| type Price = number; |
|  |
| // Object alias |
| type Coordinates = { |
| lat: number; |
| lng: number; |
| altitude?: number; |
| }; |
|  |
| // Function alias |
| type EventHandler<T> = (event: T) => void; |
| type AsyncOperation<T> = () => Promise<T>; |
|  |
| // Utility alias |
| type Nullable<T> = T | null; |
| type Optional<T> = T | null | undefined; |

## Interface vs Type Alias

| Interface — use for objects/classes | Type Alias — use for unions/tuples |
| --- | --- |
| interface Animal {name: string;}// Can extendinterface Dog extends Animal {breed: string;}// Can be reopenedinterface Animal {age?: number;} | type Animal = {name: string;};// Use intersectiontype Dog = Animal & {breed: string;};// Cannot be reopenedtype ID = string | number;type Pair = [string, number]; |

## Real-World: API Response Types

| api-types.ts |
| --- |
| type ApiStatus = "idle" | "loading" | "success" | "error"; |
|  |
| type ApiResponse<T> = { |
| data: T | null; |
| status: ApiStatus; |
| error: string | null; |
| timestamp: number; |
| }; |
|  |
| type PaginatedResponse<T> = ApiResponse<T> & { |
| pagination: { |
| page: number; |
| pageSize: number; |
| total: number; |
| totalPages: number; |
| }; |
| }; |
|  |
| // Usage |
| type UsersResponse = PaginatedResponse<User[]>; |

# 8\. Union & Intersection Types

Union types (A | B) mean "either A or B". Intersection types (A & B) mean "both A and B". These are the foundation of TypeScript's powerful type composition.

## Union Types

| union.ts |
| --- |
| // Basic union |
| type StringOrNumber = string | number; |
| function formatValue(val: StringOrNumber): string { |
| return typeof val === "number" ? val.toFixed(2) : val; |
| } |
|  |
| // Discriminated union — the most important pattern in TypeScript |
| type Shape = |
| | { kind: "circle"; radius: number } |
| | { kind: "rectangle"; width: number; height: number } |
| | { kind: "triangle"; base: number; height: number }; |
|  |
| function getArea(shape: Shape): number { |
| switch (shape.kind) { |
| case "circle": return Math.PI * shape.radius ** 2; |
| case "rectangle": return shape.width * shape.height; |
| case "triangle": return 0.5 * shape.base * shape.height; |
| } |
| } |

## Intersection Types

| intersection.ts |
| --- |
| type Timestamped = { createdAt: Date; updatedAt: Date }; |
| type SoftDeletable = { deletedAt: Date | null }; |
| type Auditable = { createdBy: string; updatedBy: string }; |
|  |
| // Combine all three |
| type AuditedEntity = Timestamped & SoftDeletable & Auditable; |
|  |
| type Order = AuditedEntity & { |
| id: string; |
| items: OrderItem[]; |
| total: number; |
| status: "pending" | "processing" | "shipped" | "delivered"; |
| }; |

## Real-World: State Machine

| state-machine.ts |
| --- |
| // Model API call states with discriminated union |
| type RequestState<T> = |
| | { status: "idle" } |
| | { status: "loading" } |
| | { status: "success"; data: T; timestamp: number } |
| | { status: "error"; error: Error; retries: number }; |
|  |
| function renderState<T>(state: RequestState<T>): string { |
| switch (state.status) { |
| case "idle": return "Ready"; |
| case "loading": return "Loading..."; |
| case "success": return `Got data at ${state.timestamp}`; |
| case "error": return `Error: ${state.error.message}`; |
| } |
| } |

_💡 Discriminated unions with a "kind" or "status" field are the most powerful pattern in TypeScript. TypeScript narrows the type automatically in each branch._

# 9\. Enums

Enums (enumerations) allow you to define a set of named constants. TypeScript has numeric enums, string enums, and const enums. String enums are most common in modern TypeScript because they produce readable output.

## Numeric & String Enums

| enums.ts |
| --- |
| // Numeric enum (auto-increments from 0) |
| enum Direction { |
| North, // 0 |
| South, // 1 |
| East, // 2 |
| West, // 3 |
| } |
|  |
| // String enum (preferred — readable at runtime) |
| enum UserRole { |
| Admin = "ADMIN", |
| Editor = "EDITOR", |
| Viewer = "VIEWER", |
| } |
|  |
| function canEdit(role: UserRole): boolean { |
| return role === UserRole.Admin || role === UserRole.Editor; |
| } |
|  |
| canEdit(UserRole.Admin); // true |
| canEdit(UserRole.Viewer); // false |

## Const Enums & Union Alternatives

| const-enum.ts |
| --- |
| // const enum — erased at compile time, inlined as values (faster) |
| const enum HttpStatus { |
| OK = 200, |
| Created = 201, |
| BadRequest = 400, |
| Unauthorized = 401, |
| NotFound = 404, |
| InternalError = 500, |
| } |
|  |
| // Modern alternative to enums — string literal union |
| // (more tree-shakeable, simpler) |
| type OrderStatus = |
| | "pending" |
| | "processing" |
| | "shipped" |
| | "delivered" |
| | "cancelled"; |
|  |
| const STATUS = { |
| Pending: "pending", |
| Processing: "processing", |
| } as const; |
| type Status = typeof STATUS[keyof typeof STATUS]; |

# 10\. Type Assertions

Type assertions tell the TypeScript compiler to treat a value as a specific type. They are like type casts in other languages — you are telling the compiler "trust me, I know what this is." Use them sparingly.

## as syntax & angle-bracket syntax

| assertions.ts |
| --- |
| // as syntax (preferred) |
| const input = document.getElementById("username") as HTMLInputElement; |
| console.log(input.value); |
|  |
| // Angle-bracket syntax (not available in JSX) |
| const canvas = <HTMLCanvasElement>document.getElementById("myCanvas"); |
|  |
| // Asserting unknown to a specific type |
| async function fetchUser(): Promise<User> { |
| const data = await fetch("/api/user").then(r => r.json()); |
| return data as User; // we trust the API returns a User |
| } |
|  |
| // Double assertion — when types are incompatible |
| // Only use as a last resort! |
| const x = someValue as unknown as TargetType; |

## Non-null Assertion Operator

| non-null.ts |
| --- |
| // The ! operator asserts that a value is not null or undefined |
|  |
| const el = document.getElementById("app"); |
| // el is HTMLElement | null |
|  |
| el!.style.color = "red"; |
| // The ! tells TS: "I promise el is not null here" |
|  |
| // Better approach — use a guard |
| if (el) { |
| el.style.color = "red"; // TypeScript now knows el is HTMLElement |
| } |

_💡 Prefer type guards (if, typeof, instanceof) over assertions. Assertions bypass type safety — they can cause runtime errors if you are wrong._

## satisfies Operator (TypeScript 4.9+)

| satisfies.ts |
| --- |
| // satisfies checks a type without widening the inferred type |
| const palette = { |
| red: [255, 0, 0], |
| green: "#00ff00", |
| blue: [0, 0, 255], |
| } satisfies Record<string, string | number[]>; |
|  |
| // palette.red is still number[] (not string | number[]) |
| palette.red.map(x => x * 2); // works — TS knows it is number[] |

# 11\. Generics

Generics allow you to write reusable, type-safe code that works with any type. Instead of writing the same function or class multiple times for different types, you write it once with a type parameter like <T>.

## Generic Functions

| generics.ts |
| --- |
| // Without generics — only works for string[] |
| function firstString(arr: string[]): string { return arr[0]; } |
|  |
| // With generics — works for any array |
| function first<T>(arr: T[]): T | undefined { return arr[0]; } |
|  |
| first([1, 2, 3]); // T is number |
| first(["a", "b", "c"]); // T is string |
| first([{ id: 1 }, { id: 2 }]); // T is { id: number } |
|  |
| // Multiple type parameters |
| function zip<A, B>(a: A[], b: B[]): [A, B][] { |
| return a.map((item, i) => [item, b[i]]); |
| } |
| zip([1, 2, 3], ["a", "b", "c"]); // [number, string][] |

## Generic Constraints

| constraints.ts |
| --- |
| // Constrain T to objects with an id property |
| function getById<T extends { id: number }>(items: T[], id: number): T | undefined { |
| return items.find(item => item.id === id); |
| } |
|  |
| // keyof constraint — pick a property from an object |
| function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { |
| return obj[key]; |
| } |
|  |
| const user = { id: 1, name: "Alice", age: 28 }; |
| getProperty(user, "name"); // string |
| getProperty(user, "age"); // number |
| // getProperty(user, "xyz"); // Error! not a valid key |

## Generic Interfaces & Classes

| generic-class.ts |
| --- |
| interface Cache<T> { |
| get(key: string): T | undefined; |
| set(key: string, value: T, ttl?: number): void; |
| delete(key: string): boolean; |
| } |
|  |
| class InMemoryCache<T> implements Cache<T> { |
| private store = new Map<string, { value: T; expires: number }>(); |
|  |
| get(key: string): T | undefined { |
| const entry = this.store.get(key); |
| if (!entry || Date.now() > entry.expires) return undefined; |
| return entry.value; |
| } |
|  |
| set(key: string, value: T, ttl = 3600000): void { |
| this.store.set(key, { value, expires: Date.now() + ttl }); |
| } |
|  |
| delete(key: string): boolean { return this.store.delete(key); } |
| } |
|  |
| const userCache = new InMemoryCache<User>(); |
| const tokenCache = new InMemoryCache<string>(); |

# 12\. Arrays & Tuples

Arrays hold multiple values of the same type. Tuples hold a fixed number of values of specific types at each position — think of them as typed arrays with known length and positions.

## Array Types

| arrays.ts |
| --- |
| // Two equivalent syntaxes |
| let nums: number[] = [1, 2, 3]; |
| let strs: Array<string> = ["a", "b", "c"]; |
|  |
| // Readonly array — cannot be mutated |
| const constants: readonly number[] = [1, 2, 3]; |
| const constants2: ReadonlyArray<number> = [1, 2, 3]; |
|  |
| // Typed array methods |
| const users: User[] = fetchUsers(); |
| const admins = users.filter((u): u is AdminUser => u.role === "admin"); |
| const names = users.map(u => u.name); // string[] |
| const found = users.find(u => u.id === 5); // User | undefined |

## Tuples

| tuples.ts |
| --- |
| // Tuple — fixed length, each position has a specific type |
| type Point2D = [number, number]; |
| type RGB = [number, number, number]; |
| type Entry = [string, unknown]; |
|  |
| const origin: Point2D = [0, 0]; |
| const red: RGB = [255, 0, 0]; |
|  |
| // Named tuple elements (TypeScript 4.0+) |
| type UserTuple = [id: number, name: string, email: string]; |
|  |
| // Destructuring tuples |
| const [x, y] = origin; |
|  |
| // Tuple with rest element |
| type AtLeastTwo = [number, number, ...number[]]; |
|  |
| // useState-style tuple return |
| function useToggle(initial: boolean): [boolean, () => void] { |
| let value = initial; |
| return [value, () => { value = !value; }]; |
| } |
| const [isOpen, toggle] = useToggle(false); |

# 13\. Modules

TypeScript uses ES Modules (import/export) as its primary module system. Modules keep your code organized, prevent naming conflicts, and enable tree-shaking. Every file with import/export is a module.

## Named & Default Exports

| math.ts (module) |
| --- |
| // Named exports |
| export function add(a: number, b: number): number { return a + b; } |
| export function subtract(a: number, b: number): number { return a - b; } |
| export const PI = 3.14159; |
|  |
| // Type exports |
| export type MathFn = (a: number, b: number) => number; |
| export interface MathResult { value: number; operation: string; } |
|  |
| // Default export |
| export default class Calculator { |
| result = 0; |
| add(n: number) { this.result += n; return this; } |
| subtract(n: number) { this.result -= n; return this; } |
| } |
| app.ts (consumer) |
| --- |
| // Import named exports |
| import { add, subtract, PI, type MathFn } from "./math"; |
|  |
| // Import default export |
| import Calculator from "./math"; |
|  |
| // Import everything as namespace |
| import * as MathUtils from "./math"; |
| MathUtils.add(1, 2); |
|  |
| // Re-export |
| export { add, subtract } from "./math"; |

## Real-World: Barrel Exports (index.ts pattern)

| src/features/users/index.ts |
| --- |
| // Barrel file — re-export everything from this feature |
| export { UserService } from "./user.service"; |
| export { UserRepository } from "./user.repository"; |
| export type { User, CreateUserDto, UpdateUserDto } from "./user.types"; |
| Usage |
| --- |
| // Clean import from a single path |
| import { UserService, UserRepository, type User } from "@/features/users"; |

# 14\. Classes

TypeScript classes build on JavaScript classes with full type support — access modifiers (public, private, protected), readonly, abstract classes, decorators, and parameter properties.

## Class Basics with Access Modifiers

| classes.ts |
| --- |
| class BankAccount { |
| // Parameter properties — shorthand for declaring + assigning |
| constructor( |
| public readonly id: string, |
| private balance: number, |
| protected owner: string, |
| ) {} |
|  |
| deposit(amount: number): void { |
| if (amount <= 0) throw new Error("Amount must be positive"); |
| this.balance += amount; |
| } |
|  |
| withdraw(amount: number): void { |
| if (amount > this.balance) throw new Error("Insufficient funds"); |
| this.balance -= amount; |
| } |
|  |
| get currentBalance(): number { return this.balance; } |
| } |
|  |
| const account = new BankAccount("ACC-001", 1000, "Alice"); |
| account.deposit(500); |
| console.log(account.currentBalance); // 1500 |

## Abstract Classes & Inheritance

| abstract.ts |
| --- |
| abstract class Notification { |
| constructor(protected recipient: string, protected message: string) {} |
|  |
| // Must be implemented by subclasses |
| abstract send(): Promise<void>; |
|  |
| // Shared implementation |
| log(): void { |
| console.log(`[${new Date().toISOString()}] Notifying ${this.recipient}`); |
| } |
| } |
|  |
| class EmailNotification extends Notification { |
| constructor( |
| recipient: string, message: string, |
| private subject: string |
| ) { super(recipient, message); } |
|  |
| async send(): Promise<void> { |
| this.log(); |
| await emailService.send({ |
| to: this.recipient, subject: this.subject, body: this.message |
| }); |
| } |
| } |
|  |
| class SMSNotification extends Notification { |
| async send(): Promise<void> { |
| this.log(); |
| await smsService.send(this.recipient, this.message); |
| } |
| } |

# 15\. Utility Types

TypeScript ships with powerful built-in utility types that transform existing types into new ones. These are generic types in the TypeScript standard library.

## Partial, Required, Readonly, Pick, Omit

| utility-types.ts |
| --- |
| interface User { |
| id: number; |
| name: string; |
| email: string; |
| age: number; |
| role: string; |
| } |
|  |
| // Partial<T> — all properties optional |
| type UpdateUserDto = Partial<User>; |
| // { id?: number; name?: string; ... } |
|  |
| // Required<T> — all properties required |
| type StrictUser = Required<User>; |
|  |
| // Readonly<T> — all properties readonly |
| type ImmutableUser = Readonly<User>; |
|  |
| // Pick<T, K> — select specific keys |
| type UserSummary = Pick<User, "id" | "name" | "email">; |
|  |
| // Omit<T, K> — exclude specific keys |
| type CreateUserDto = Omit<User, "id">; |

## Record, Exclude, Extract, NonNullable, ReturnType

| more-utils.ts |
| --- |
| // Record<K, V> — object with keys K and values V |
| type Permissions = Record<UserRole, boolean>; |
| type StatusMap = Record<string, "active" | "inactive">; |
|  |
| // Exclude<T, U> — remove types from union |
| type AllStatus = "active" | "inactive" | "pending" | "deleted"; |
| type ActiveStatuses = Exclude<AllStatus, "deleted">; |
| // "active" | "inactive" | "pending" |
|  |
| // Extract<T, U> — keep only matching types |
| type StringOrNumber = string | number | boolean; |
| type OnlyStrNum = Extract<StringOrNumber, string | number>; |
|  |
| // NonNullable<T> — remove null and undefined |
| type SafeUser = NonNullable<User | null | undefined>; // User |
|  |
| // ReturnType<T> — infer return type of a function |
| function getConfig() { return { host: "localhost", port: 3000 }; } |
| type Config = ReturnType<typeof getConfig>; |
| // { host: string; port: number } |

# 16\. Advanced Types

Advanced TypeScript features let you create highly expressive, self-validating type definitions. These include conditional types, mapped types, template literal types, and infer.

## Conditional Types

| conditional.ts |
| --- |
| // T extends U ? X : Y |
| type IsString<T> = T extends string ? true : false; |
| type A = IsString<string>; // true |
| type B = IsString<number>; // false |
|  |
| // Practical: flatten array type |
| type Flatten<T> = T extends Array<infer Item> ? Item : T; |
| type Str = Flatten<string[]>; // string |
| type Num = Flatten<number>; // number (not an array) |
|  |
| // Awaited<T> — unwrap Promise type |
| type Result = Awaited<Promise<User>>; // User |

## Mapped Types

| mapped.ts |
| --- |
| // Make all properties optional |
| type MyPartial<T> = { [K in keyof T]?: T[K] }; |
|  |
| // Make all properties nullable |
| type Nullable<T> = { [K in keyof T]: T[K] | null }; |
|  |
| // Transform all values to a different type |
| type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] }; |
|  |
| // Practical: validation schema from type |
| type ValidationRules<T> = { |
| [K in keyof T]: { |
| required?: boolean; |
| minLength?: T[K] extends string ? number : never; |
| min?: T[K] extends number ? number : never; |
| } |
| }; |

## Template Literal Types

| template-literals.ts |
| --- |
| type EventName = "click" | "focus" | "blur"; |
| type EventHandler = `on${Capitalize<EventName>}`; |
| // "onClick" | "onFocus" | "onBlur" |
|  |
| type Route = "/users" | "/posts" | "/comments"; |
| type ApiRoute = `/api/v1${Route}`; |
| // "/api/v1/users" | "/api/v1/posts" | "/api/v1/comments" |
|  |
| // CSS property builder |
| type CSSProperty = "margin" | "padding" | "border"; |
| type CSSDirection = "top" | "right" | "bottom" | "left"; |
| type CSSLonghand = `${CSSProperty}-${CSSDirection}`; |
| // "margin-top" | "margin-right" | ... | "border-left" |

# 17\. Error Handling

TypeScript enables safer, more expressive error handling. You can create typed custom error classes, use discriminated unions for results, and safely handle unknown errors from try/catch blocks.

## Custom Error Classes

| errors.ts |
| --- |
| class AppError extends Error { |
| constructor( |
| message: string, |
| public readonly code: string, |
| public readonly statusCode: number = 500 |
| ) { |
| super(message); |
| this.name = this.constructor.name; |
| } |
| } |
|  |
| class NotFoundError extends AppError { |
| constructor(resource: string, id: string | number) { |
| super(`${resource} with id ${id} not found`, "NOT_FOUND", 404); |
| } |
| } |
|  |
| class ValidationError extends AppError { |
| constructor(public readonly fields: Record<string, string>) { |
| super("Validation failed", "VALIDATION_ERROR", 400); |
| } |
| } |

## Result Pattern (Railway-Oriented Programming)

| result.ts |
| --- |
| // Avoid exceptions for expected failures |
| type Result<T, E = Error> = |
| | { success: true; data: T } |
| | { success: false; error: E }; |
|  |
| async function getUser(id: number): Promise<Result<User, AppError>> { |
| try { |
| const user = await db.users.findById(id); |
| if (!user) return { success: false, error: new NotFoundError("User", id) }; |
| return { success: true, data: user }; |
| } catch (err) { |
| return { success: false, error: new AppError("DB error", "DB_ERROR") }; |
| } |
| } |
|  |
| // Usage — explicit handling of both cases |
| const result = await getUser(1); |
| if (result.success) { |
| console.log(result.data.name); |
| } else { |
| console.error(result.error.message); |
| } |

_💡 In catch blocks, TypeScript types the caught error as unknown (since TypeScript 4.4). Always check the type before accessing error properties._

# 18\. TypeScript with React

TypeScript and React work together seamlessly. You get type-safe props, state, events, refs, context, and component definitions. Use .tsx extension for files with JSX.

## Typing Props & FC

| Button.tsx |
| --- |
| import React, { type ButtonHTMLAttributes } from "react"; |
|  |
| interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { |
| variant?: "primary" | "secondary" | "danger"; |
| size?: "sm" | "md" | "lg"; |
| isLoading?: boolean; |
| leftIcon?: React.ReactNode; |
| } |
|  |
| export function Button({ |
| variant = "primary", |
| size = "md", |
| isLoading = false, |
| leftIcon, |
| children, |
| disabled, |
| ...rest |
| }: ButtonProps) { |
| return ( |
| <button |
| {...rest} |
| disabled={disabled || isLoading} |
| className={`btn btn-${variant} btn-${size}`} |
| > |
| {isLoading ? <Spinner /> : leftIcon} |
| {children} |
| </button> |
| ); |
| } |

## useState, useRef, useReducer with Types

| hooks-typing.tsx |
| --- |
| import { useState, useRef, useReducer } from "react"; |
|  |
| // useState — inferred from initial value |
| const [count, setCount] = useState(0); // number |
| const [name, setName] = useState(""); // string |
|  |
| // useState — explicit type for complex / nullable state |
| const [user, setUser] = useState<User | null>(null); |
|  |
| // useRef |
| const inputRef = useRef<HTMLInputElement>(null); |
| const timerRef = useRef<ReturnType<typeof setTimeout>>(); |
|  |
| // useReducer |
| type Action = |
| | { type: "increment" } |
| | { type: "decrement" } |
| | { type: "reset"; payload: number }; |
|  |
| function reducer(state: number, action: Action): number { |
| switch (action.type) { |
| case "increment": return state + 1; |
| case "decrement": return state - 1; |
| case "reset": return action.payload; |
| } |
| } |
|  |
| const [value, dispatch] = useReducer(reducer, 0); |

# 19\. Custom Hooks (TypeScript)

Custom hooks encapsulate reusable stateful logic. TypeScript makes them self-documenting — callers know exactly what they receive from the hook's return type.

## useLocalStorage Hook

| useLocalStorage.ts |
| --- |
| import { useState, useCallback } from "react"; |
|  |
| function useLocalStorage<T>(key: string, initialValue: T) { |
| const [storedValue, setStoredValue] = useState<T>(() => { |
| try { |
| const item = window.localStorage.getItem(key); |
| return item ? (JSON.parse(item) as T) : initialValue; |
| } catch { |
| return initialValue; |
| } |
| }); |
|  |
| const setValue = useCallback((value: T | ((val: T) => T)) => { |
| try { |
| const next = value instanceof Function ? value(storedValue) : value; |
| setStoredValue(next); |
| window.localStorage.setItem(key, JSON.stringify(next)); |
| } catch (error) { |
| console.error(error); |
| } |
| }, [key, storedValue]); |
|  |
| return [storedValue, setValue] as const; |
| } |
|  |
| // Usage |
| const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light"); |

## useFetch Hook

| useFetch.ts |
| --- |
| import { useState, useEffect, useCallback } from "react"; |
|  |
| interface FetchState<T> { |
| data: T | null; |
| isLoading: boolean; |
| error: string | null; |
| refetch: () => void; |
| } |
|  |
| function useFetch<T>(url: string): FetchState<T> { |
| const [data, setData] = useState<T | null>(null); |
| const [isLoading, setIsLoading] = useState(true); |
| const [error, setError] = useState<string | null>(null); |
| const [trigger, setTrigger] = useState(0); |
|  |
| useEffect(() => { |
| let cancelled = false; |
| setIsLoading(true); |
| fetch(url) |
| .then(r => r.json() as Promise<T>) |
| .then(d => { if (!cancelled) { setData(d); setError(null); } }) |
| .catch(e => { if (!cancelled) setError(e.message); }) |
| .finally(() => { if (!cancelled) setIsLoading(false); }); |
| return () => { cancelled = true; }; |
| }, [url, trigger]); |
|  |
| const refetch = useCallback(() => setTrigger(t => t + 1), []); |
| return { data, isLoading, error, refetch }; |
| } |
|  |
| // Usage |
| const { data: users, isLoading } = useFetch<User[]>("/api/users"); |

# 20\. API Integration

TypeScript shines when integrating with APIs. You can define precise types for requests and responses, create type-safe HTTP clients, and ensure your API layer is fully typed end-to-end.

## Typed API Client

| api-client.ts |
| --- |
| interface ApiConfig { |
| baseUrl: string; |
| defaultHeaders?: Record<string, string>; |
| timeout?: number; |
| } |
|  |
| class ApiClient { |
| constructor(private config: ApiConfig) {} |
|  |
| private async request<T>(endpoint: string, init?: RequestInit): Promise<T> { |
| const response = await fetch(`${this.config.baseUrl}${endpoint}`, { |
| ...init, |
| headers: { "Content-Type": "application/json", ...this.config.defaultHeaders, ...init?.headers }, |
| }); |
| if (!response.ok) { |
| const error = await response.json().catch(() => ({})); |
| throw new ApiError(response.status, error.message ?? "Request failed"); |
| } |
| return response.json() as Promise<T>; |
| } |
|  |
| get<T>(url: string, headers?: Record<string, string>) { |
| return this.request<T>(url, { method: "GET", headers }); |
| } |
| post<T>(url: string, body: unknown) { |
| return this.request<T>(url, { method: "POST", body: JSON.stringify(body) }); |
| } |
| put<T>(url: string, body: unknown) { |
| return this.request<T>(url, { method: "PUT", body: JSON.stringify(body) }); |
| } |
| delete<T>(url: string) { |
| return this.request<T>(url, { method: "DELETE" }); |
| } |
| } |

## Using Zod for Runtime Validation

| zod-api.ts |
| --- |
| // npm install zod |
| import { z } from "zod"; |
|  |
| const UserSchema = z.object({ |
| id: z.number(), |
| name: z.string().min(1), |
| email: z.string().email(), |
| role: z.enum(["admin", "editor", "viewer"]), |
| }); |
|  |
| // Derive TypeScript type from schema — single source of truth! |
| type User = z.infer<typeof UserSchema>; |
|  |
| async function fetchUser(id: number): Promise<User> { |
| const raw = await api.get(`/users/${id}`); |
| return UserSchema.parse(raw); // throws if invalid |
| } |

# 21\. Forms (TypeScript)

Type-safe forms ensure your form data, validation, and submission handlers are consistent. We cover plain React forms with TypeScript, plus React Hook Form with typed schemas.

## Controlled Form with TypeScript

| LoginForm.tsx |
| --- |
| import { useState, type FormEvent, type ChangeEvent } from "react"; |
|  |
| interface LoginFormData { |
| email: string; |
| password: string; |
| rememberMe: boolean; |
| } |
|  |
| interface FormErrors { |
| email?: string; |
| password?: string; |
| } |
|  |
| function validate(data: LoginFormData): FormErrors { |
| const errors: FormErrors = {}; |
| if (!data.email.includes("@")) errors.email = "Invalid email"; |
| if (data.password.length < 8) errors.password = "Min 8 characters"; |
| return errors; |
| } |
|  |
| export function LoginForm() { |
| const [form, setForm] = useState<LoginFormData>({ |
| email: "", password: "", rememberMe: false |
| }); |
| const [errors, setErrors] = useState<FormErrors>({}); |
|  |
| function handleChange(e: ChangeEvent<HTMLInputElement>) { |
| const { name, value, type, checked } = e.target; |
| setForm(prev => ({ |
| ...prev, |
| [name]: type === "checkbox" ? checked : value |
| })); |
| } |
|  |
| async function handleSubmit(e: FormEvent<HTMLFormElement>) { |
| e.preventDefault(); |
| const errs = validate(form); |
| if (Object.keys(errs).length) { setErrors(errs); return; } |
| await authService.login(form); |
| } |
|  |
| return ( |
| <form onSubmit={handleSubmit}> |
| <input name="email" value={form.email} onChange={handleChange} /> |
| {errors.email && <span>{errors.email}</span>} |
| <button type="submit">Login</button> |
| </form> |
| ); |
| } |

## React Hook Form + Zod (Production Pattern)

| RegisterForm.tsx (RHF + Zod) |
| --- |
| // npm install react-hook-form zod @hookform/resolvers |
| import { useForm } from "react-hook-form"; |
| import { z } from "zod"; |
| import { zodResolver } from "@hookform/resolvers/zod"; |
|  |
| const schema = z.object({ |
| name: z.string().min(2, "Name too short"), |
| email: z.string().email("Invalid email"), |
| password: z.string().min(8, "Password too short"), |
| confirmPassword: z.string() |
| }).refine(d => d.password === d.confirmPassword, { |
| message: "Passwords do not match", |
| path: ["confirmPassword"], |
| }); |
|  |
| type FormData = z.infer<typeof schema>; |
|  |
| export function RegisterForm() { |
| const { register, handleSubmit, formState: { errors } } = |
| useForm<FormData>({ resolver: zodResolver(schema) }); |
|  |
| return ( |
| <form onSubmit={handleSubmit(data => authService.register(data))}> |
| <input {...register("email")} /> |
| {errors.email && <p>{errors.email.message}</p>} |
| </form> |
| ); |
| } |

# 22\. State Management

TypeScript makes state management libraries like Zustand, Redux Toolkit, and React Context fully type-safe. You get autocomplete for actions, selectors, and state shape throughout your app.

## Zustand (Recommended for Most Apps)

| store.ts (Zustand) |
| --- |
| // npm install zustand |
| import { create } from "zustand"; |
|  |
| interface CartItem { |
| id: string; |
| name: string; |
| price: number; |
| quantity: number; |
| } |
|  |
| interface CartStore { |
| items: CartItem[]; |
| total: number; |
| addItem: (item: Omit<CartItem, "quantity">) => void; |
| removeItem: (id: string) => void; |
| updateQuantity: (id: string, quantity: number) => void; |
| clearCart: () => void; |
| } |
|  |
| export const useCartStore = create<CartStore>((set, get) => ({ |
| items: [], |
| total: 0, |
|  |
| addItem: (item) => set(state => { |
| const existing = state.items.find(i => i.id === item.id); |
| const items = existing |
| ? state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i) |
| : [...state.items, { ...item, quantity: 1 }]; |
| return { items, total: items.reduce((s, i) => s + i.price * i.quantity, 0) }; |
| }), |
|  |
| removeItem: (id) => set(state => ({ |
| items: state.items.filter(i => i.id !== id) |
| })), |
|  |
| updateQuantity: (id, quantity) => set(state => ({ |
| items: state.items.map(i => i.id === id ? { ...i, quantity } : i) |
| })), |
|  |
| clearCart: () => set({ items: [], total: 0 }), |
| })); |

## Typed React Context

| AuthContext.tsx |
| --- |
| import { createContext, useContext, useState, type ReactNode } from "react"; |
|  |
| interface AuthUser { id: number; name: string; role: string; token: string; } |
|  |
| interface AuthContextType { |
| user: AuthUser | null; |
| isAuthenticated: boolean; |
| login: (email: string, password: string) => Promise<void>; |
| logout: () => void; |
| } |
|  |
| const AuthContext = createContext<AuthContextType | null>(null); |
|  |
| export function AuthProvider({ children }: { children: ReactNode }) { |
| const [user, setUser] = useState<AuthUser | null>(null); |
|  |
| async function login(email: string, password: string) { |
| const authUser = await authService.login(email, password); |
| setUser(authUser); |
| } |
|  |
| return ( |
| <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout: () => setUser(null) }}> |
| {children} |
| </AuthContext.Provider> |
| ); |
| } |
|  |
| // Custom hook — throws if used outside provider |
| export function useAuth(): AuthContextType { |
| const ctx = useContext(AuthContext); |
| if (!ctx) throw new Error("useAuth must be inside AuthProvider"); |
| return ctx; |
| } |

_💡 For large apps use Redux Toolkit — it has excellent TypeScript support with typed slices, async thunks, and selectors built in._

**END OF DOCUMENTATION**

_Happy coding with TypeScript! 🚀_