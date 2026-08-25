# Product Requirements Document (PRD)

## Project Name: GameLoop (JavaScript Core Mechanics Arena)

---

## 1. Executive Summary
**GameLoop** is an educational, interactive JavaScript simulation and game engine built to provide developers with a concrete, hands-on demonstration of four fundamental JavaScript runtime concepts:
1. **Closures** (Lexical Scoping and Data Encapsulation)
2. **Hoisting** (Creation Phase vs. Execution Phase, Function Hoisting, and Temporal Dead Zone)
3. **Event Loop** (Call Stack, Microtask Queue vs. Macrotask Queue execution lifecycle)
4. **Promises vs. Callbacks** (Asynchronous control flow, Callback Hell vs. Promise Chaining & `async/await`)

The project is engineered to run seamlessly across both modern web browsers (via an interactive Cyberpunk Arcade UI) and Node.js command-line environments with zero external dependencies.

---

## 2. Target Audience & User Personas
- **Junior & Mid-Level JavaScript Engineers**: Preparing for technical interviews and deepening runtime mastery.
- **Frontend / Fullstack Developers**: Seeking a clean, visual model of event loop prioritization and private state encapsulation.
- **Instructors & Mentors**: Looking for runnable, interactive teaching material.

---

## 3. Product Goals & Objectives
- **Zero-Dependency Architecture**: Pure Vanilla JavaScript (ES6+), HTML5, and CSS3.
- **Universal Runtime**: 100% functional in both Node.js (CLI) and Web Browsers (UI).
- **Interactive Verification**: Provide direct action triggers to see each JavaScript mechanism in real time.
- **Robust Documentation**: Comprehensive PRD, HLD, LLD, and README files in the root folder.

---

## 4. Functional Requirements

### 4.1 Module 1: JavaScript Closures (Fighter Arena)
- **FR-1.1**: The system must provide a factory function `createFighter(name, hp, attackPower)` that encapsulates private variables (`hp`, `maxHp`, `combo`, `shield`, `history`).
- **FR-1.2**: State mutation must only be possible via exposed closure methods (`attack`, `receiveDamage`, `heal`, `activateShield`).
- **FR-1.3**: Direct modifications (e.g., `hero.hp = 9999`) must have zero effect on internal state.
- **FR-1.4**: Provide an accumulator closure generator (`createScoreMultiplier`) to show persistent lexical state across function invocations.

### 4.2 Module 2: JavaScript Hoisting (Hoisting Inspector)
- **FR-2.1**: Demonstrate **Function Declaration Hoisting** by executing a function before its lexical declaration line.
- **FR-2.2**: Demonstrate **`var` Hoisting** by showing that accessing a `var` prior to assignment evaluates to `undefined`.
- **FR-2.3**: Demonstrate the **Temporal Dead Zone (TDZ)** for `let` and `const` variables.

### 4.3 Module 3: JavaScript Event Loop (Turn Scheduler)
- **FR-3.1**: Model a multi-phase combat turn scheduler demonstrating:
  1. Synchronous execution on the **Call Stack**.
  2. Draining of the **Microtask Queue** (`Promise.resolve().then()`, `queueMicrotask`).
  3. Processing tasks from the **Macrotask Queue** (`setTimeout`).
- **FR-3.2**: Provide ordered timestamped execution logs validating that Microtasks always drain completely before Macrotasks execute.

### 4.4 Module 4: Promises vs Callbacks (Async Spellbook)
- **FR-4.1**: Implement a multi-step async ritual (Gather Reagents -> Channel Mana -> Unleash Spell) using **error-first nested callbacks** (demonstrating Callback Hell).
- **FR-4.2**: Implement the equivalent async workflow using **Promise chaining** (`.then()` / `.catch()`).
- **FR-4.3**: Implement the workflow using modern **`async / await`** with `try / catch` error boundary handling.
- **FR-4.4**: Implement concurrent async orchestration using **`Promise.all()`** for dual-spell combination attacks.

---

## 5. Non-Functional Requirements
- **NFR-1 (Performance)**: Instantaneous execution without lagging the main thread.
- **NFR-2 (Maintainability & Clean Code)**: Clean separation of core engine logic (`src/game.js`), CLI runner (`src/cli.js`), and web UI.
- **NFR-3 (Cross-Platform)**: Compatible with Node.js v14+ and all modern evergreen browsers (Chrome, Firefox, Safari, Edge).

---

## 6. Success Metrics & Acceptance Criteria
| Criteria | Target | Verification Method |
| :--- | :--- | :--- |
| Zero External Dependencies | 0 npm packages required | `package.json` dependencies empty |
| CLI Runnable | Complete execution | `node src/cli.js` passes |
| Web UI Interactivity | 100% interactive controls | Visual verification in browser |
| Concept Coverage | 4/4 topics demonstrated | Verified in code & test runs |
