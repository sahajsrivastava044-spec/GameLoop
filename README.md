# ⚡ GameLoop: JavaScript Core Mechanics Arena

An educational, interactive game simulation and demonstration engine showcasing four foundational JavaScript concepts:
1. **Closures** (Lexical Scoping, Private State & Data Encapsulation)
2. **Hoisting** (Function Hoisting, `var` vs. `let`/`const`, and Temporal Dead Zone)
3. **Event Loop** (Call Stack, Microtask Queue vs. Macrotask Queue priority)
4. **Promises vs. Callbacks** (Asynchronous Flow, Callback Hell vs. Promise Chaining & `async/await`)

---

## 🎮 Live Project Features

- 🛡️ **Interactive Web UI (`index.html`)**: Cyberpunk retro-arcade dashboard featuring real-time visual health bars, event loop lane inspectors, hoisting diagnostic outputs, and an async spellbook console.
- 💻 **Node.js Terminal CLI (`src/cli.js`)**: Complete colored terminal runner executing and validating all 4 concepts in standard Node environments.
- 📦 **Zero External Dependencies**: Pure Vanilla ES6+ JavaScript, HTML5, and CSS3.

---

## 🚀 Quickstart Guide

### Option 1: Run in Browser
Simply open `index.html` in any modern web browser:
```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

### Option 2: Run in Node.js Terminal
```bash
# Run CLI demo
node src/cli.js

# Or via npm script
npm start
```

---

## 📚 JavaScript Concepts Deep-Dive

### 1. JavaScript Closures
A **closure** is the combination of a function bundled together (enclosed) with references to its surrounding state (the **lexical environment**). In other words, a closure gives an inner function access to an outer function's scope even after the outer function has finished executing.

```javascript
function createFighter(name, initialHp = 100, attackPower = 20) {
  // Private variables - impossible to mutate directly from outside
  let hp = initialHp;
  let combo = 0;

  return {
    getName: () => name,
    getStats: () => ({ name, hp, combo }),
    attack: (target) => {
      combo += 1;
      const damage = attackPower + (combo * 2);
      if (target) target.receiveDamage(damage);
      return { damage, combo };
    },
    receiveDamage: (dmg) => {
      hp = Math.max(0, hp - dmg);
      combo = 0;
    }
  };
}

const hero = createFighter('Cyber Knight', 100);
hero.hp = 9999; // ❌ Has NO effect on the internal hp variable!
console.log(hero.getStats().hp); // Output: 100 (Safe and encapsulated)
```

---

### 2. JavaScript Hoisting
During the **Creation Phase** before code execution, the JavaScript engine allocates memory for function declarations and variables:
- **Function Declarations**: Hoisted with their full definitions, allowing them to be called *before* their lexical declaration.
- **`var` variables**: Hoisted and initialized to `undefined`.
- **`let` and `const`**: Hoisted into the **Temporal Dead Zone (TDZ)**; accessing them before initialization throws a `ReferenceError`.

```javascript
// 1. Function Declaration Hoisting: Works!
console.log(hoistedSpell()); // Output: "Casting Lightning!"

function hoistedSpell() {
  return "Casting Lightning!";
}

// 2. var Hoisting: Evaluates to undefined
console.log(banner); // Output: undefined
var banner = "Arena Champion";

// 3. let / const TDZ: Throws ReferenceError
console.log(heroName); // ReferenceError: Cannot access 'heroName' before initialization
let heroName = "Shadow Blade";
```

---

### 3. JavaScript Event Loop (Microtasks vs. Macrotasks)
JavaScript has a single-threaded runtime model based on an **Event Loop**:
1. **Call Stack**: Executes synchronous code line-by-line.
2. **Microtask Queue** (`Promise.then`, `queueMicrotask`): Executed immediately after the current synchronous stack clears. The microtask queue is **completely drained** before moving on.
3. **Macrotask Queue** (`setTimeout`, `setInterval`, I/O): Executed one task per loop iteration after microtasks are drained.

```javascript
console.log('1. Sync: Turn Start'); // Call Stack (Immediate)

setTimeout(() => {
  console.log('4. Macrotask: Animation Rendered'); // Macrotask Queue (Last)
}, 0);

Promise.resolve().then(() => {
  console.log('2. Microtask: Passive Buff Applied'); // Microtask Queue (Before Macrotasks)
}).then(() => {
  console.log('3. Microtask Chain: State Invariant Checked');
});

console.log('1. Sync: Turn Input Accepted'); // Call Stack (Immediate)

// Output Order:
// 1. Sync: Turn Start
// 1. Sync: Turn Input Accepted
// 2. Microtask: Passive Buff Applied
// 3. Microtask Chain: State Invariant Checked
// 4. Macrotask: Animation Rendered
```

---

### 4. Promises vs. Callbacks
Asynchronous JavaScript has evolved from nested callbacks to Promises and `async/await`:

#### A. Nested Callbacks ("Callback Hell" / "Pyramid of Doom")
```javascript
gatherReagents((err, res1) => {
  if (err) return handleError(err);
  channelMana((err, res2) => {
    if (err) return handleError(err);
    unleashSpell((err, res3) => {
      if (err) return handleError(err);
      console.log('Spell cast successfully!');
    });
  });
});
```

#### B. Modern Promises & Async/Await
```javascript
// Clean, readable, composable with standard try/catch error boundaries
async function castRitual(spellName) {
  try {
    const reagents = await gatherReagents();
    const mana = await channelMana();
    const result = await unleashSpell(spellName);
    console.log('Spell cast successfully:', result);
  } catch (error) {
    console.error('Ritual failed:', error.message);
  }
}

// Concurrent execution via Promise.all
const [spell1, spell2] = await Promise.all([
  castRitual('Fireball'),
  castRitual('Frostbolt')
]);
```

---

## 📁 Project Structure

```
GameLoop/
├── src/
│   ├── game.js        # Universal core engine (Closures, Hoisting, Event Loop, Promises)
│   └── cli.js         # Interactive Terminal CLI test runner
├── index.html         # Cyberpunk Web UI dashboard
├── styles.css         # Modern dark theme styles
├── package.json       # Project configuration
├── PRD.md             # Product Requirements Document
├── HLD.md             # High Level Design Document
├── LLD.md             # Low Level Design Document
└── README.md          # Project Documentation
```

---

## 🔗 Repository
- **GitHub**: [https://github.com/sahajsrivastava044-spec/GameLoop.git](https://github.com/sahajsrivastava044-spec/GameLoop.git)
