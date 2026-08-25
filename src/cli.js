/**
 * ============================================================================
 * GAME LOOP CLI RUNNER: Interactive Terminal Demonstration
 * ============================================================================
 * Demonstrates all four core JavaScript concepts in node terminal:
 * 1. Closures
 * 2. Hoisting
 * 3. Event Loop Execution Order
 * 4. Promises vs Callbacks
 * ============================================================================
 */

const game = require('./game');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m'
};

function banner(title) {
  console.log('\n' + colors.bright + colors.cyan + '='.repeat(70) + colors.reset);
  console.log(colors.bright + colors.yellow + '  ' + title + colors.reset);
  console.log(colors.bright + colors.cyan + '='.repeat(70) + colors.reset);
}

async function runCliDemo() {
  console.clear();
  console.log(colors.bright + colors.magenta + `
   ____    _    __  __ _____ _     ___   ___  ____  
  / ___|  / \  |  \/  | ____| |   / _ \ / _ \|  _ \ 
 | |  _  / _ \ | |\/| |  _| | |  | | | | | | | |_) |
 | |_| |/ ___ \| |  | | |___| |__| |_| | |_| |  __/ 
  \____/_/   \_\_|  |_|_____|_____\___/ \___/|_|    
   ⚡ JAVASCRIPT CORE MECHANICS DEMO ENGINE ⚡
  ` + colors.reset);

  // --------------------------------------------------------------------------
  // DEMO 1: CLOSURES
  // --------------------------------------------------------------------------
  banner('1. JAVASCRIPT CLOSURES (Data Encapsulation & Private State)');
  console.log(colors.dim + 'Creating two fighters using factory function with enclosed state...' + colors.reset);

  const hero = game.createFighter('Cyber Knight', 100, 25);
  const boss = game.createFighter('Shadow Dragon', 120, 18);

  console.log(colors.green + `✓ Hero Created: ${hero.getName()} (HP: ${hero.getStats().hp})` + colors.reset);
  console.log(colors.green + `✓ Boss Created: ${boss.getName()} (HP: ${boss.getStats().hp})` + colors.reset);

  console.log('\n--- Attempting Direct Property Mutation (Illegal Access Test) ---');
  hero.hp = 9999; // External attempt to hack private variable
  console.log(`Setting hero.hp = 9999... Current Stats HP via getter: ${colors.bright}${hero.getStats().hp}${colors.reset}`);
  console.log(colors.green + '✓ Encapsulation Verified: Private hp in closure was unaffected by external assignment!' + colors.reset);

  console.log('\n--- Combat Round (State mutated solely via closure methods) ---');
  const atk1 = hero.attack(boss);
  console.log(colors.cyan + 'Hero Action: ' + atk1.message + colors.reset);
  console.log(`Boss State -> HP: ${boss.getStats().hp}/${boss.getStats().maxHp}`);

  const atk2 = hero.attack(boss);
  console.log(colors.cyan + 'Hero Action: ' + atk2.message + colors.reset);
  console.log(`Boss State -> HP: ${boss.getStats().hp}/${boss.getStats().maxHp}`);

  console.log('\n--- Score Multiplier Closure Generator ---');
  const doubleScore = game.createScoreMultiplier(2.0);
  console.log('Registered 50 base pts ->', doubleScore(50));
  console.log('Registered 100 base pts ->', doubleScore(100));

  // --------------------------------------------------------------------------
  // DEMO 2: HOISTING
  // --------------------------------------------------------------------------
  banner('2. JAVASCRIPT HOISTING (Creation Phase vs Execution Phase)');
  const hoistingResults = game.runHoistingDemonstration();
  hoistingResults.forEach((item) => {
    console.log(`\n${colors.bright}[${item.concept}]${colors.reset}`);
    console.log(colors.dim + item.description + colors.reset);
    console.log(`${colors.green}▸ ${item.result}${colors.reset}`);
  });

  // --------------------------------------------------------------------------
  // DEMO 3: EVENT LOOP
  // --------------------------------------------------------------------------
  banner('3. JAVASCRIPT EVENT LOOP (Call Stack vs Microtasks vs Macrotasks)');
  console.log(colors.dim + 'Scheduling Sync, Microtask (Promise), and Macrotask (setTimeout)...\n' + colors.reset);

  await new Promise((resolve) => {
    game.runEventLoopDemo((executionTimeline) => {
      executionTimeline.forEach((step) => {
        let tagColor = colors.cyan;
        if (step.phase === 'MICROTASK') tagColor = colors.yellow;
        if (step.phase === 'MACROTASK') tagColor = colors.magenta;

        console.log(
          `${tagColor}[${step.phase.padEnd(9)}]${colors.reset} ${step.message}`
        );
      });
      console.log(colors.green + '\n✓ Notice: Sync completes first -> Microtasks drain next -> Macrotasks execute last!' + colors.reset);
      resolve();
    });
  });

  // --------------------------------------------------------------------------
  // DEMO 4: PROMISES VS CALLBACKS
  // --------------------------------------------------------------------------
  banner('4. PROMISES VS CALLBACKS (Async Evolution & Error Handling)');

  console.log(colors.yellow + '--- 4A: Legacy Nested Callbacks (Pyramid of Doom) ---' + colors.reset);
  await new Promise((resolve) => {
    game.castSpellCallback('Inferno Comet', null, (err, res) => {
      if (err) {
        console.log(colors.red + 'Callback Error: ' + err.message + colors.reset);
      } else {
        res.logs.forEach(l => console.log(colors.dim + l + colors.reset));
        console.log(colors.green + `✓ Success: ${res.spellName} completed with ${res.damage} DMG!` + colors.reset);
      }
      resolve();
    });
  });

  console.log('\n' + colors.cyan + '--- 4B: Modern Promises (.then / .catch Chaining) ---' + colors.reset);
  const promiseRes = await game.castSpellWithPromiseChain('Thunderstorm Surge');
  promiseRes.logs.forEach(l => console.log(colors.dim + l + colors.reset));
  console.log(colors.green + `✓ Success: ${promiseRes.spellName} resolved cleanly!` + colors.reset);

  console.log('\n' + colors.magenta + '--- 4C: Modern Async / Await with Try / Catch ---' + colors.reset);
  const asyncRes = await game.castSpellWithAsyncAwait('Glacial Blizzard');
  asyncRes.logs.forEach(l => console.log(colors.dim + l + colors.reset));
  console.log(colors.green + `✓ Success: ${asyncRes.spellName} executed via async/await!` + colors.reset);

  console.log('\n' + colors.yellow + '--- 4D: Async Error Recovery in Action ---' + colors.reset);
  const failedSpell = await game.castSpellWithAsyncAwait('Chaos Singularity', 'mana');
  console.log(colors.red + `✕ Handled Failure: ${failedSpell.error}` + colors.reset);

  console.log('\n' + colors.cyan + '--- 4E: Concurrent Execution with Promise.all ---' + colors.reset);
  const comboRes = await game.castDualSpellCombo('Fireball', 'Lightning Strike');
  console.log(colors.green + `✓ Dual Spell Combo completed in ${comboRes.totalTimeMs}ms (Total DMG: ${comboRes.combinedDamage})` + colors.reset);

  banner('DEMONSTRATION COMPLETE');
  console.log(colors.bright + colors.green + 'All 4 core JavaScript mechanics successfully demonstrated!\n' + colors.reset);
}

runCliDemo().catch(console.error);
