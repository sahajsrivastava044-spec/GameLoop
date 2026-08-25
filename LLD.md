# Low Level Design (LLD)

## Project: GameLoop (JavaScript Core Mechanics Arena)

---

## 1. Module Specifications & Interfaces

### 1.1 Fighter Closure Factory (`createFighter`)
```javascript
/**
 * @param {string} name - Fighter display name
 * @param {number} initialHp - Starting health points
 * @param {number} attackPower - Base attack power
 * @returns {FighterInstance}
 */
function createFighter(name, initialHp = 100, attackPower = 20)
```

#### Scope Chain & State Encapsulation:
```
Global Scope
  └── createFighter Execution Context
        ├── Private Environment Record:
        │     ├── hp: 100
        │     ├── maxHp: 100
        │     ├── combo: 0
        │     ├── shield: 0
        │     └── history: []
        └── Returned Public API:
              ├── getName()
              ├── getStats()
              ├── attack(target)
              ├── receiveDamage(amount)
              ├── activateShield(amount)
              ├── heal(amount)
              └── getHistory()
```

#### Method Logic:
- `attack(target)`: Computes damage `attackPower + Math.floor(combo * 2.5)`, increments `combo`, calls `target.receiveDamage(damage)`, and logs the action.
- `receiveDamage(amount)`: Subtracts incoming damage from `shield` first; remaining damage reduces `hp` (clamped to 0) and resets `combo` to 0.
- `activateShield(amount)`: Adds `amount` to private `shield`.
- `heal(amount)`: Adds `amount` to private `hp` (clamped to `maxHp`).

---

### 1.2 Hoisting Evaluator (`runHoistingDemonstration`)
```javascript
/**
 * @returns {Array<{concept: string, description: string, result: string, status: string}>}
 */
function runHoistingDemonstration()
```

#### Execution Phase Breakdown:
1. **Creation Phase**:
   - `hoistedBattleCry` identifier is registered with its function object in the Environment Record.
   - `var hoistedVarBanner` is registered and initialized to `undefined`.
   - `let tdzHero` is registered in the Lexical Environment in an *uninitialized* state (TDZ).
2. **Execution Phase**:
   - Calling `hoistedBattleCry()` succeeds before its lexical line because the function object is already bound.
   - Evaluating `hoistedVarBanner` before assignment returns `undefined`.
   - Evaluating `tdzHero` before assignment throws `ReferenceError` (caught safely in demo).

---

### 1.3 Event Loop Turn Scheduler (`runEventLoopDemo`)
```javascript
/**
 * @param {Function} [onComplete] - Callback receiving the ordered timeline array
 * @returns {Array<LogEntry>} Synchronous log slice
 */
function runEventLoopDemo(onComplete)
```

#### State Machine & Priority Scheduling:
```
[1. Call Stack] ───────────────> Sync Step 1
[1. Call Stack] ───────────────> Schedule setTimeout 0ms (Macrotask 1)
[1. Call Stack] ───────────────> Schedule Promise.then (Microtask 1)
[1. Call Stack] ───────────────> Schedule queueMicrotask (Microtask 2)
[1. Call Stack] ───────────────> Sync Step 2
                                  │
                                  ▼
[2. Microtask Queue] ──────────> Drain Microtask 1 (Promise.then)
[2. Microtask Queue] ──────────> Drain Microtask 2 (queueMicrotask)
                                  │
                                  ▼
[3. Macrotask Queue] ──────────> Dequeue Macrotask 1 (setTimeout 0ms)
[3. Macrotask Queue] ──────────> Schedule & Dequeue Macrotask 2 (setTimeout 10ms)
                                  │
                                  ▼
                             onComplete(timeline)
```

---

### 1.4 Async Spellbook Engine (Promises vs. Callbacks)

#### 1.4.1 Callback Implementation:
```javascript
function castSpellCallback(spellName, shouldFail, onComplete)
```
- Utilizes nested `setTimeout` calls.
- Adheres to Node.js error-first convention: `callback(error, result)`.

#### 1.4.2 Promise Helper Functions:
```javascript
const spellHelpers = {
  gatherReagents: (shouldFail) => Promise<string>,
  channelMana: (shouldFail) => Promise<string>,
  unleashSpell: (spellName, shouldFail) => Promise<string>
};
```

#### 1.4.3 Promise Chain vs. Async/Await Signatures:
```javascript
function castSpellWithPromiseChain(spellName, shouldFail) -> Promise<SpellResult>
async function castSpellWithAsyncAwait(spellName, shouldFail) -> Promise<SpellResult>
async function castDualSpellCombo(spell1, spell2) -> Promise<ComboResult>
```

---

## 2. Data Structures

```typescript
interface FighterStats {
  name: string;
  hp: number;
  maxHp: number;
  combo: number;
  shield: number;
  isAlive: boolean;
}

interface LogEntry {
  order: number;
  phase: 'SYNC' | 'MICROTASK' | 'MACROTASK';
  message: string;
  timestamp: number;
}

interface SpellResult {
  success: boolean;
  spellName?: string;
  damage?: number;
  error?: string;
  type: string;
  logs: string[];
}
```
