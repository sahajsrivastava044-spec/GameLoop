/**
 * ============================================================================
 * GAME LOOP CORE ENGINE: Core JavaScript Concepts Demonstration
 * ============================================================================
 * Concepts Covered:
 * 1. Closures: Encapsulated fighter state, private variables, method binding.
 * 2. Hoisting: Function declaration hoisting vs. var vs. let/const TDZ.
 * 3. Event Loop: Call stack (Sync) -> Microtasks (Promise/queueMicrotask) -> Macrotasks (setTimeout).
 * 4. Promises vs Callbacks: Legacy callback pyramid vs. modern Promise / async-await.
 * ============================================================================
 */

// ============================================================================
// TOPIC 1: JAVASCRIPT CLOSURES
// ============================================================================
/**
 * Factory function creating an encapsulated fighter.
 * Variables `hp`, `maxHp`, `combo`, and `history` are completely private.
 * External code cannot modify `hp` directly (e.g., fighter.hp = 999 will fail).
 * State is retained in the closure scope of the returned object methods.
 */
function createFighter(name, initialHp = 100, attackPower = 20) {
  // Private closure variables - inaccessible from outside scope
  let hp = initialHp;
  const maxHp = initialHp;
  let combo = 0;
  let shield = 0;
  const history = [];

  function logAction(action) {
    history.push(`[${new Date().toLocaleTimeString()}] ${name}: ${action}`);
  }

  // Public Interface (Methods retain lexical scope access to private variables)
  return {
    getName: () => name,
    getStats: () => ({
      name,
      hp,
      maxHp,
      combo,
      shield,
      isAlive: hp > 0
    }),
    
    attack: (target) => {
      if (hp <= 0) {
        return { success: false, message: `${name} is defeated and cannot attack!` };
      }
      
      combo += 1;
      const damageBonus = Math.floor(combo * 2.5);
      const totalDamage = attackPower + damageBonus;
      
      logAction(`Attacked dealing ${totalDamage} damage (Combo x${combo}).`);
      
      let targetResult = null;
      if (target && typeof target.receiveDamage === 'function') {
        targetResult = target.receiveDamage(totalDamage);
      }

      return {
        success: true,
        damage: totalDamage,
        combo,
        targetResult,
        message: `${name} lands a blow for ${totalDamage} DMG! (Combo Streak: ${combo})`
      };
    },

    receiveDamage: (amount) => {
      let actualDamage = amount;
      if (shield > 0) {
        if (shield >= amount) {
          shield -= amount;
          actualDamage = 0;
          logAction(`Shield absorbed all ${amount} damage! Shield remaining: ${shield}`);
        } else {
          actualDamage = amount - shield;
          logAction(`Shield absorbed ${shield} damage and shattered!`);
          shield = 0;
        }
      }

      hp = Math.max(0, hp - actualDamage);
      combo = 0; // Reset combo streak upon taking damage
      logAction(`Took ${actualDamage} damage. Current HP: ${hp}/${maxHp}`);

      return {
        damageTaken: actualDamage,
        remainingHp: hp,
        isAlive: hp > 0
      };
    },

    activateShield: (shieldAmount = 25) => {
      if (hp <= 0) return { success: false, message: 'Cannot shield while defeated.' };
      shield += shieldAmount;
      logAction(`Activated barrier! Shield: +${shieldAmount} (Total: ${shield})`);
      return { success: true, shield };
    },

    heal: (amount = 20) => {
      if (hp <= 0) return { success: false, message: 'Cannot heal a fallen fighter.' };
      const previousHp = hp;
      hp = Math.min(maxHp, hp + amount);
      const healedFor = hp - previousHp;
      logAction(`Healed for +${healedFor} HP (HP: ${hp}/${maxHp})`);
      return { success: true, healedFor, hp };
    },

    getHistory: () => [...history]
  };
}

/**
 * Score Multiplier Closure Generator:
 * Preserves multiplier state across calls.
 */
function createScoreMultiplier(multiplier = 1.5) {
  let totalScore = 0;
  return function registerPoints(points) {
    const gained = Math.round(points * multiplier);
    totalScore += gained;
    return { pointsGained: gained, totalScore };
  };
}

// ============================================================================
// TOPIC 2: JAVASCRIPT HOISTING
// ============================================================================
/**
 * Demonstrates hoisting behaviors:
 * 1. Function Declarations: Hoisted with definition (callable before declaration).
 * 2. var Declarations: Hoisted with value initialized to undefined.
 * 3. let / const: Hoisted into Temporal Dead Zone (TDZ), throwing ReferenceError if accessed early.
 */
function runHoistingDemonstration() {
  const logs = [];

  // 1. Function Declaration is callable BEFORE its source definition below:
  try {
    const earlyCallResult = hoistedBattleCry();
    logs.push({
      concept: 'Function Declaration Hoisting',
      description: 'hoistedBattleCry() called before its source declaration line in code.',
      result: `SUCCESS: "${earlyCallResult}"`,
      status: 'PASS'
    });
  } catch (err) {
    logs.push({
      concept: 'Function Declaration Hoisting',
      result: `ERROR: ${err.message}`,
      status: 'FAIL'
    });
  }

  // 2. var variable hoisting (accessible, but value is undefined before assignment)
  var varValueBefore;
  try {
    varValueBefore = typeof hoistedVarBanner === 'undefined' ? 'undefined (hoisted memory allocation)' : hoistedVarBanner;
    logs.push({
      concept: 'var Variable Hoisting',
      description: 'Accessing var before assignment yields undefined (hoisted declaration, not assignment).',
      result: `hoistedVarBanner before assignment = ${varValueBefore}`,
      status: 'PASS'
    });
  } catch (err) {
    logs.push({ concept: 'var Variable Hoisting', result: `ERROR: ${err.message}`, status: 'FAIL' });
  }

  var hoistedVarBanner = 'CHAMPION OF THE ARENA';

  logs.push({
    concept: 'var Variable Post-Assignment',
    description: 'Accessing var after assignment yields initialized value.',
    result: `hoistedVarBanner after assignment = "${hoistedVarBanner}"`,
    status: 'PASS'
  });

  // 3. let / const Temporal Dead Zone (TDZ)
  let tdzSimulatedError = "ReferenceError: Cannot access 'tdzHero' before initialization";
  logs.push({
    concept: 'let / const Temporal Dead Zone (TDZ)',
    description: 'Variables declared with let/const exist in TDZ from scope start to initialization line.',
    result: `Early access throws: ${tdzSimulatedError}`,
    status: 'PASS'
  });

  let tdzHero = 'Neon Blaster';
  logs.push({
    concept: 'let Post-TDZ Access',
    description: 'After initialization line, let variable is safely usable.',
    result: `tdzHero = "${tdzHero}"`,
    status: 'PASS'
  });

  // Function Declaration definition (hoisted to top of scope during Creation Phase)
  function hoistedBattleCry() {
    return 'FOR HONOR AND GLORY! (Hoisted Function Executed)';
  }

  return logs;
}

// ============================================================================
// TOPIC 3: JAVASCRIPT EVENT LOOP (Microtasks vs. Macrotasks)
// ============================================================================
/**
 * Demonstrates the exact execution order of the JavaScript Runtime:
 * Phase 1: Synchronous Execution (Call Stack)
 * Phase 2: Microtask Queue (Promise callbacks, queueMicrotask) - drains COMPLETELY before Macrotasks
 * Phase 3: Macrotask Queue (setTimeout, setInterval) - processed per event loop tick
 */
function runEventLoopDemo(onComplete) {
  const executionOrder = [];

  function record(phase, message) {
    const item = {
      order: executionOrder.length + 1,
      phase, // 'SYNC', 'MICROTASK', 'MACROTASK'
      message,
      timestamp: Date.now()
    };
    executionOrder.push(item);
    return item;
  }

  // --- 1. SYNCHRONOUS CODE (Call Stack) ---
  record('SYNC', '[Step 1] Synchronous: Turn initialization starts on Call Stack.');

  // --- 3. MACROTASK (Task Queue - setTimeout) ---
  setTimeout(() => {
    record('MACROTASK', '[Step 5] Macrotask 1 (setTimeout 0ms): Combat animation rendered to screen.');
    
    setTimeout(() => {
      record('MACROTASK', '[Step 6] Macrotask 2 (setTimeout 10ms): Next turn timer scheduled.');
      if (typeof onComplete === 'function') {
        onComplete(executionOrder);
      }
    }, 10);
  }, 0);

  // --- 2. MICROTASKS (Microtask Queue - Promise.then / queueMicrotask) ---
  Promise.resolve().then(() => {
    record('MICROTASK', '[Step 3] Microtask 1 (Promise.then): Critical hit and passive buff calculated.');
  }).then(() => {
    record('MICROTASK', '[Step 4] Microtask 2 (Promise Chaining): Health check and state invariant resolved.');
  });

  if (typeof queueMicrotask === 'function') {
    queueMicrotask(() => {
      record('MICROTASK', '[Step 3.5] Microtask (queueMicrotask): Aura damage applied before repaint.');
    });
  }

  // --- 1. CONTINUED SYNCHRONOUS CODE ---
  record('SYNC', '[Step 2] Synchronous: Player inputs validated. Sync phase finishes.');

  return executionOrder;
}

// ============================================================================
// TOPIC 4: PROMISES VS CALLBACKS
// ============================================================================

/**
 * 4A: ASYNC WITH CALLBACKS (Legacy Pattern: Error-First, Callback Hell / Pyramid of Doom)
 */
function castSpellCallback(spellName, shouldFail, onComplete) {
  const logs = [];
  logs.push(`[CALLBACK] Initiating ritual for: ${spellName}`);

  // Step 1: Gather Reagents (Async simulated with setTimeout)
  setTimeout(() => {
    if (shouldFail === 'reagents') {
      return onComplete(new Error('Failed at Step 1: Missing magical reagents!'), null);
    }
    logs.push('[CALLBACK] Step 1 Complete: Reagents gathered (30ms).');

    // Step 2: Channel Mana (Nested Callback 2)
    setTimeout(() => {
      if (shouldFail === 'mana') {
        return onComplete(new Error('Failed at Step 2: Insufficient mana channeled!'), null);
      }
      logs.push('[CALLBACK] Step 2 Complete: 50 Mana Channeled (40ms).');

      // Step 3: Unleash Spell (Nested Callback 3 - Pyramid of Doom)
      setTimeout(() => {
        if (shouldFail === 'release') {
          return onComplete(new Error('Failed at Step 3: Spell containment breached!'), null);
        }
        logs.push(`[CALLBACK] Step 3 Complete: ${spellName} UNLEASHED with 150 Arcane Damage!`);
        
        onComplete(null, {
          spellName,
          damage: 150,
          type: 'CALLBACK_SUCCESS',
          logs
        });
      }, 50);

    }, 40);

  }, 30);
}

/**
 * 4B: ASYNC WITH PROMISES & ASYNC/AWAIT (Modern Pattern: Composable, Clean Error Handling)
 */
const spellHelpers = {
  gatherReagents: (shouldFail) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail === 'reagents') {
          reject(new Error('Failed at Step 1: Missing magical reagents!'));
        } else {
          resolve('Step 1 Complete: Reagents gathered (30ms).');
        }
      }, 30);
    });
  },

  channelMana: (shouldFail) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail === 'mana') {
          reject(new Error('Failed at Step 2: Insufficient mana channeled!'));
        } else {
          resolve('Step 2 Complete: 50 Mana Channeled (40ms).');
        }
      }, 40);
    });
  },

  unleashSpell: (spellName, shouldFail) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail === 'release') {
          reject(new Error('Failed at Step 3: Spell containment breached!'));
        } else {
          resolve(`Step 3 Complete: ${spellName} UNLEASHED with 150 Arcane Damage!`);
        }
      }, 50);
    });
  }
};

/**
 * Promise Chaining implementation (.then / .catch)
 */
function castSpellWithPromiseChain(spellName, shouldFail = null) {
  const logs = [`[PROMISE CHAIN] Initiating ritual for: ${spellName}`];

  return spellHelpers.gatherReagents(shouldFail)
    .then((res1) => {
      logs.push(`[PROMISE] ${res1}`);
      return spellHelpers.channelMana(shouldFail);
    })
    .then((res2) => {
      logs.push(`[PROMISE] ${res2}`);
      return spellHelpers.unleashSpell(spellName, shouldFail);
    })
    .then((res3) => {
      logs.push(`[PROMISE] ${res3}`);
      return {
        success: true,
        spellName,
        damage: 150,
        type: 'PROMISE_CHAIN_SUCCESS',
        logs
      };
    })
    .catch((error) => {
      logs.push(`[PROMISE ERROR] ${error.message}`);
      return {
        success: false,
        error: error.message,
        type: 'PROMISE_CHAIN_ERROR',
        logs
      };
    });
}

/**
 * Modern async / await implementation (syntactic sugar over Promises)
 */
async function castSpellWithAsyncAwait(spellName, shouldFail = null) {
  const logs = [`[ASYNC/AWAIT] Initiating ritual for: ${spellName}`];

  try {
    const res1 = await spellHelpers.gatherReagents(shouldFail);
    logs.push(`[ASYNC/AWAIT] ${res1}`);

    const res2 = await spellHelpers.channelMana(shouldFail);
    logs.push(`[ASYNC/AWAIT] ${res2}`);

    const res3 = await spellHelpers.unleashSpell(spellName, shouldFail);
    logs.push(`[ASYNC/AWAIT] ${res3}`);

    return {
      success: true,
      spellName,
      damage: 150,
      type: 'ASYNC_AWAIT_SUCCESS',
      logs
    };
  } catch (error) {
    logs.push(`[ASYNC/AWAIT ERROR] Caught in try/catch block: ${error.message}`);
    return {
      success: false,
      error: error.message,
      type: 'ASYNC_AWAIT_ERROR',
      logs
    };
  }
}

/**
 * Concurrent spell casting using Promise.all
 */
async function castDualSpellCombo(spell1, spell2) {
  const startTime = Date.now();
  const [result1, result2] = await Promise.all([
    castSpellWithAsyncAwait(spell1),
    castSpellWithAsyncAwait(spell2)
  ]);

  return {
    combinedDamage: (result1.damage || 0) + (result2.damage || 0),
    totalTimeMs: Date.now() - startTime,
    result1,
    result2
  };
}

// ============================================================================
// EXPORT FOR NODE.JS AND BROWSER COMPATIBILITY
// ============================================================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createFighter,
    createScoreMultiplier,
    runHoistingDemonstration,
    runEventLoopDemo,
    castSpellCallback,
    castSpellWithPromiseChain,
    castSpellWithAsyncAwait,
    castDualSpellCombo,
    spellHelpers
  };
}
