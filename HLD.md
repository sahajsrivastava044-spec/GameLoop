# High Level Design (HLD)

## Project: GameLoop (JavaScript Core Mechanics Arena)

---

## 1. System Architecture Overview

GameLoop is structured with a decoupled, dual-runtime architecture. The core logic resides in a single, universal JavaScript module (`src/game.js`) that exposes pure functions and factory closures. This core is consumed by two presentation layers:
1. **Interactive Web Application** (`index.html` + `styles.css`): Visual arcade interface.
2. **Terminal CLI Application** (`src/cli.js`): Command-line test suite and formatted output runner.

```mermaid
graph TD
    subgraph Presentation Layer
        UI[Web UI: index.html + styles.css]
        CLI[Terminal CLI: src/cli.js]
    end

    subgraph Core Engine: src/game.js
        Closures[1. Closure Fighter Factory]
        Hoisting[2. Hoisting Evaluation Engine]
        EventLoop[3. Event Loop Turn Scheduler]
        AsyncPipeline[4. Async Spellbook: Callbacks & Promises]
    end

    subgraph JavaScript Runtime Environment
        Stack[Call Stack: Synchronous]
        Micro[Microtask Queue: Promises / queueMicrotask]
        Macro[Macrotask Queue: setTimeout]
        Heap[Memory Heap: Closure Lexical Environments]
    end

    UI --> Core Engine
    CLI --> Core Engine
    Core Engine --> Stack
    Core Engine --> Micro
    Core Engine --> Macro
    Core Engine --> Heap
```

---

## 2. Architectural Components

### 2.1 Closure & Encapsulation Engine
- **Purpose**: Creates self-contained entities with private mutable state.
- **Mechanism**: Utilizes JavaScript function scopes (Lexical Environments) to encapsulate private variables within outer scope while returning method references bound to those variables.
- **Memory Model**: Outer function execution context finishes, but its Lexical Environment Record is retained in the heap because the inner methods hold active references.

### 2.2 Hoisting Evaluation Engine
- **Purpose**: Exposes the dual-phase nature of the JavaScript Execution Context (Creation Phase vs. Execution Phase).
- **Mechanism**:
  - Functions declared via `function name() {}` are placed in the Lexical Environment during Creation Phase with complete definition pointers.
  - `var` identifiers are allocated memory and initialized to `undefined`.
  - `let` / `const` identifiers are registered in the scope but remain uninitialized, defining the Temporal Dead Zone (TDZ).

### 2.3 Event Loop & Queue Prioritization Engine
- **Purpose**: Models the exact event scheduling behavior of the browser and Node.js runtimes.
- **Sequence Flow**:
  1. Synchronous operations occupy and clear the **Call Stack**.
  2. Microtasks (`Promise.then`, `queueMicrotask`) are queued in the **Microtask Queue** and drained to completion before rendering/next tasks.
  3. Macrotasks (`setTimeout`) are placed in the **Task Queue** and dequeued one per event loop tick.

```mermaid
sequenceDiagram
    autonumber
    participant Stack as Call Stack (Sync)
    participant Micro as Microtask Queue
    participant Macro as Macrotask Queue

    Stack->>Stack: 1. Execute Synchronous Step 1
    Stack->>Macro: 2. Schedule setTimeout (Macrotask 1)
    Stack->>Micro: 3. Schedule Promise.then (Microtask 1)
    Stack->>Micro: 4. Schedule queueMicrotask (Microtask 2)
    Stack->>Stack: 5. Execute Synchronous Step 2
    Note over Stack: Call Stack Empty!
    Micro->>Stack: 6. Drain Microtask 1
    Micro->>Stack: 7. Drain Microtask 2
    Note over Micro: Microtask Queue Empty!
    Macro->>Stack: 8. Dequeue & Run Macrotask 1
```

### 2.4 Asynchronous Pipeline (Promises vs. Callbacks)
- **Purpose**: Contrasts legacy continuation-passing style (CPS) with modern monadic Promise abstractions.
- **Workflow Comparison**:
  - **Callbacks**: Error-first signatures `(err, data)` nested in recursive frames (Pyramid of Doom).
  - **Promises**: Composable state machines (`Pending`, `Fulfilled`, `Rejected`) supporting flat `.then()` chains, `async/await` synchronous-style syntax, and `Promise.all` concurrent execution.

---

## 3. Data Flow Diagram

```mermaid
flowchart LR
    UserInput[User Trigger / Action] --> Dispatcher{Runtime Mode}
    Dispatcher -->|Web Browser| DOMController[UI Event Handler]
    Dispatcher -->|Node.js CLI| CLIController[CLI Async Runner]
    
    DOMController --> GameCore[game.js Core Modules]
    CLIController --> GameCore

    GameCore --> State[Internal Closure State]
    GameCore --> LogOutput[Execution Log Timeline]
    
    LogOutput --> DOMRenderer[Render HTML / CSS Bars]
    LogOutput --> CLIRenderer[Console Color Output]
```
