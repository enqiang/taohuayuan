(function () {
  const source = window.TAOYUAN_GAME_DATA;
  const storageKey = "taoyuan-card-run-v2";
  const musicSources = {
    ambient: "assets/audio/taoyuan_ambient.ogg",
    battle: "assets/audio/taoyuan_battle.ogg",
    boss: "assets/audio/taoyuan_boss.ogg"
  };
  const glossary = {
    灵息: "本回合可用资源。打出卡牌会消耗灵息，回合开始时恢复。",
    花势: "桃花积蓄的势能。部分卡牌会获得、消耗或按花势追加伤害。",
    护甲: "抵挡本回合受到的伤害，通常在下一回合开始前清空。",
    易伤: "带有易伤的目标受到攻击伤害提高 50%，每回合减少 1 层。",
    虚弱: "带有虚弱的目标造成攻击伤害降低 25%，每回合减少 1 层。",
    消耗: "打出后本场战斗移出牌堆，不会进入弃牌堆。",
    遗物: "本局长期生效的被动能力，通常来自精英战或事件。",
    抽牌: "从抽牌堆拿牌到手牌。抽牌堆空时会洗入弃牌堆。",
    弃牌堆: "本回合用过或回合结束丢弃的牌会先进入这里。",
    迷雾: "负面状态牌，无法打出，回合结束时消耗。"
  };

  const chapters = source.chapters;
  const route = [
    { type: "combat", chapter: 0, enemy: "mist", title: "溪行忘路" },
    { type: "combat", chapter: 1, enemy: "petalShade", title: "桃林尽头" },
    { type: "elite", chapter: 2, enemy: "caveGate", title: "山有小口", relic: true },
    { type: "event", chapter: 3, event: "openLand", title: "豁然开朗" },
    { type: "combat", chapter: 4, enemy: "villageDoubt", title: "村中相见" },
    { type: "rest", chapter: 5, event: "elderRest", title: "避秦往事" },
    { type: "elite", chapter: 6, enemy: "oathGate", title: "此中人语云", relic: true },
    { type: "event", chapter: 7, event: "markPath", title: "处处志之" },
    { type: "combat", chapter: 8, enemy: "officialSearch", title: "太守寻源" },
    { type: "boss", chapter: 9, enemy: "lostSource", title: "南阳刘子骥" }
  ];

  const cards = {
    oarStrike: {
      id: "oarStrike",
      name: "短棹击",
      type: "攻击",
      rarity: "starter",
      cost: 1,
      text: "造成 6 点伤害。",
      tags: ["溪", "击"]
    },
    poleGuard: {
      id: "poleGuard",
      name: "撑篙守",
      type: "技能",
      rarity: "starter",
      cost: 1,
      text: "获得 5 点护甲。",
      tags: ["守"]
    },
    followStream: {
      id: "followStream",
      name: "缘溪行",
      type: "技能",
      rarity: "starter",
      cost: 1,
      text: "获得 2 点护甲。抽 2 张牌。",
      tags: ["抽牌"]
    },
    peachCut: {
      id: "peachCut",
      name: "桃枝斩",
      type: "攻击",
      rarity: "common",
      cost: 1,
      text: "造成 8 点伤害。获得 1 点花势。",
      tags: ["花势"]
    },
    bambooWall: {
      id: "bambooWall",
      name: "桑竹成垒",
      type: "技能",
      rarity: "common",
      cost: 2,
      text: "获得 10 点护甲。若有花势，消耗 1 点并额外获得 5 点护甲。",
      tags: ["守", "花势"]
    },
    fishingNet: {
      id: "fishingNet",
      name: "渔网缚",
      type: "攻击",
      rarity: "common",
      cost: 1,
      text: "造成 4 点伤害。施加 2 层虚弱。",
      tags: ["虚弱"]
    },
    petalStep: {
      id: "petalStep",
      name: "落英步",
      type: "技能",
      rarity: "common",
      cost: 0,
      text: "获得 2 点花势。抽 1 张牌。",
      tags: ["花势", "抽牌"]
    },
    findLight: {
      id: "findLight",
      name: "仿佛若光",
      type: "攻击",
      rarity: "uncommon",
      cost: 1,
      text: "造成 5 点伤害。施加 2 层易伤。",
      tags: ["易伤"]
    },
    wineFeast: {
      id: "wineFeast",
      name: "设酒相待",
      type: "技能",
      rarity: "uncommon",
      cost: 1,
      text: "回复 6 点生命。抽 1 张牌。消耗。",
      tags: ["回复"],
      exhaust: true
    },
    quietPond: {
      id: "quietPond",
      name: "美池静影",
      type: "技能",
      rarity: "uncommon",
      cost: 1,
      text: "获得 8 点护甲。回复 3 点生命。",
      tags: ["守", "回复"]
    },
    markPath: {
      id: "markPath",
      name: "处处志之",
      type: "技能",
      rarity: "uncommon",
      cost: 0,
      text: "失去 2 点生命。获得 2 点灵息。抽 1 张牌。",
      tags: ["爆发", "抽牌"]
    },
    springBurst: {
      id: "springBurst",
      name: "花源迸发",
      type: "攻击",
      rarity: "rare",
      cost: 2,
      text: "造成 4 点伤害。每点花势额外造成 4 点伤害，然后清空花势。",
      tags: ["花势"]
    },
    blossomStorm: {
      id: "blossomStorm",
      name: "落英缤纷",
      type: "攻击",
      rarity: "rare",
      cost: 2,
      text: "连续 5 次造成 4 点伤害。",
      tags: ["连击"]
    },
    fisherSong: {
      id: "fisherSong",
      name: "渔歌入梦",
      type: "技能",
      rarity: "rare",
      cost: 1,
      text: "获得 1 点灵息。抽 3 张牌。消耗。",
      tags: ["抽牌", "爆发"],
      exhaust: true
    },
    daze: {
      id: "daze",
      name: "迷雾",
      type: "状态",
      rarity: "status",
      cost: null,
      text: "无法打出。回合结束时消耗。",
      tags: ["负面"],
      unplayable: true,
      exhaust: true
    }
  };

  const starterDeck = [
    "oarStrike",
    "oarStrike",
    "oarStrike",
    "oarStrike",
    "oarStrike",
    "poleGuard",
    "poleGuard",
    "poleGuard",
    "poleGuard",
    "followStream"
  ];

  const rewardPool = [
    "peachCut",
    "bambooWall",
    "fishingNet",
    "petalStep",
    "findLight",
    "wineFeast",
    "quietPond",
    "markPath",
    "springBurst",
    "blossomStorm",
    "fisherSong"
  ];

  const relics = {
    peachCharm: { id: "peachCharm", name: "桃枝信物", text: "每场战斗开始时获得 1 点花势。" },
    bambooToken: { id: "bambooToken", name: "桑竹护符", text: "每场战斗开始时获得 4 点护甲。" },
    springJar: { id: "springJar", name: "美池水罐", text: "战斗胜利后回复 4 点生命。" },
    oarHead: { id: "oarHead", name: "旧船短棹", text: "每场战斗第一回合获得 1 点额外灵息。" },
    hiddenMap: { id: "hiddenMap", name: "半卷暗图", text: "普通战斗奖励金币 +8。" }
  };

  const enemies = {
    mist: {
      name: "溪雾游魂",
      image: "assets/images/item_water_ripple.webp",
      hp: 38,
      gold: 16,
      intents: [
        { type: "attack", amount: 6, text: "攻击 6" },
        { type: "curse", amount: 1, text: "塞入迷雾" },
        { type: "attack", amount: 8, text: "攻击 8" }
      ]
    },
    petalShade: {
      name: "落英幻影",
      image: "assets/images/item_fallen_petals.webp",
      hp: 44,
      gold: 18,
      intents: [
        { type: "attack", amount: 7, text: "攻击 7" },
        { type: "block", amount: 8, text: "护甲 8" },
        { type: "attackDebuff", amount: 5, weak: 1, text: "攻击 5 / 虚弱" }
      ]
    },
    caveGate: {
      name: "山口石灵",
      image: "assets/images/item_cave_light.webp",
      hp: 64,
      gold: 28,
      intents: [
        { type: "attack", amount: 12, text: "重击 12" },
        { type: "block", amount: 12, text: "石壁 12" },
        { type: "buff", amount: 2, text: "蓄力 +2" }
      ]
    },
    villageDoubt: {
      name: "惊疑村声",
      image: "assets/images/char_elder.webp",
      hp: 52,
      gold: 20,
      intents: [
        { type: "attackDebuff", amount: 6, weak: 1, text: "质询 6 / 虚弱" },
        { type: "block", amount: 10, text: "围观 10" },
        { type: "attack", amount: 9, text: "攻击 9" }
      ]
    },
    oathGate: {
      name: "守秘山门",
      image: "assets/images/item_stone_gate.webp",
      hp: 72,
      gold: 32,
      intents: [
        { type: "attack", amount: 10, text: "山风 10" },
        { type: "curse", amount: 2, text: "迷雾 x2" },
        { type: "attack", amount: 14, text: "闭门 14" }
      ]
    },
    officialSearch: {
      name: "太守追索",
      image: "assets/images/char_official.webp",
      hp: 58,
      gold: 24,
      intents: [
        { type: "attack", amount: 11, text: "缉令 11" },
        { type: "buff", amount: 3, text: "调兵 +3" },
        { type: "attackDebuff", amount: 8, weak: 2, text: "盘问 8 / 虚弱" }
      ]
    },
    lostSource: {
      name: "不复得路",
      image: "assets/images/char_tao_shadow.webp",
      hp: 96,
      gold: 0,
      intents: [
        { type: "attack", amount: 14, text: "迷途 14" },
        { type: "curse", amount: 2, text: "迷雾 x2" },
        { type: "block", amount: 18, text: "云合 18" },
        { type: "attack", amount: 20, text: "不复得路 20" }
      ]
    }
  };

  const events = {
    openLand: {
      title: "豁然开朗",
      body: "山洞尽头忽然明亮。田畴、池水和桑竹在风里展开，你可以选择这一段旅途的走向。",
      choices: [
        { label: "在良田补给", detail: "回复 18 点生命。", action: "heal18" },
        { label: "折一枝桃花", detail: "获得遗物：桃枝信物。", action: "relicPeach" },
        { label: "搜寻隐路", detail: "获得 35 金币，但失去 8 点生命。", action: "goldRisk" }
      ]
    },
    markPath: {
      title: "处处志之",
      body: "归途上的树痕看起来很可靠，可雾气已经开始改变水声。你要相信标记，还是相信直觉？",
      choices: [
        { label: "相信标记", detail: "获得遗物：半卷暗图。", action: "relicMap" },
        { label: "顺水而返", detail: "移除牌库中一张基础牌。", action: "removeBasic" },
        { label: "逆雾探路", detail: "获得一张稀有牌，但失去 10 点生命。", action: "rareRisk" }
      ]
    },
    elderRest: {
      title: "避秦往事",
      body: "老者点亮竹灯，讲起先世避乱的旧事。夜色很稳，你有一小段真正安全的时间。",
      choices: [
        { label: "安睡一夜", detail: "回复 24 点生命。", action: "heal24" },
        { label: "修整短棹", detail: "获得遗物：旧船短棹。", action: "relicOar" },
        { label: "汲一罐美池水", detail: "获得遗物：美池水罐。", action: "relicJar" }
      ]
    }
  };

  const els = {
    startScreen: document.querySelector("#start-screen"),
    gameScreen: document.querySelector("#game-screen"),
    startGame: document.querySelector("#start-game"),
    continueGame: document.querySelector("#continue-game"),
    runKicker: document.querySelector("#run-kicker"),
    runTitle: document.querySelector("#run-title"),
    routeStrip: document.querySelector("#route-strip"),
    openGlossary: document.querySelector("#open-glossary"),
    toggleMusic: document.querySelector("#toggle-music"),
    musicState: document.querySelector("#music-state"),
    openDeck: document.querySelector("#open-deck"),
    deckCount: document.querySelector("#deck-count"),
    goldValue: document.querySelector("#gold-value"),
    relicCount: document.querySelector("#relic-count"),
    scene: document.querySelector("#scene"),
    ambientLayer: document.querySelector("#ambient-layer"),
    nodeType: document.querySelector("#node-type"),
    encounterTitle: document.querySelector("#encounter-title"),
    abandonRun: document.querySelector("#abandon-run"),
    battlefield: document.querySelector("#battlefield"),
    fxLayer: document.querySelector("#fx-layer"),
    eventStage: document.querySelector("#event-stage"),
    playerHpBar: document.querySelector("#player-hp-bar"),
    playerHpText: document.querySelector("#player-hp-text"),
    playerBlock: document.querySelector("#player-block"),
    enemyPortrait: document.querySelector("#enemy-portrait"),
    enemyName: document.querySelector("#enemy-name"),
    enemyHpBar: document.querySelector("#enemy-hp-bar"),
    enemyHpText: document.querySelector("#enemy-hp-text"),
    enemyBlock: document.querySelector("#enemy-block"),
    enemyStatus: document.querySelector("#enemy-status"),
    intentText: document.querySelector("#intent-text"),
    combatLog: document.querySelector("#combat-log"),
    energyValue: document.querySelector("#energy-value"),
    flowerValue: document.querySelector("#flower-value"),
    drawCount: document.querySelector("#draw-count"),
    discardCount: document.querySelector("#discard-count"),
    endTurn: document.querySelector("#end-turn"),
    hand: document.querySelector("#hand"),
    rewardPanel: document.querySelector("#reward-panel"),
    rewardTitle: document.querySelector("#reward-title"),
    rewardOptions: document.querySelector("#reward-options"),
    skipReward: document.querySelector("#skip-reward"),
    deckPanel: document.querySelector("#deck-panel"),
    deckList: document.querySelector("#deck-list"),
    glossaryPanel: document.querySelector("#glossary-panel"),
    glossaryList: document.querySelector("#glossary-list"),
    endingPanel: document.querySelector("#ending-panel"),
    endingTitle: document.querySelector("#ending-title"),
    endingBody: document.querySelector("#ending-body"),
    restartGame: document.querySelector("#restart-game"),
    toast: document.querySelector("#toast")
  };

  let state = loadState();
  let toastTimer = null;
  const audio = createAudioController();

  function newState() {
    return {
      version: 2,
      started: false,
      phase: "start",
      nodeIndex: 0,
      maxHp: 70,
      hp: 70,
      gold: 0,
      relics: [],
      deck: [...starterDeck],
      rewardChoices: [],
      combat: null,
      removedThisEvent: false
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && saved.version === 2) return saved;
    } catch (error) {
      console.warn("Card save could not be read.", error);
    }
    return newState();
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function startFresh() {
    state = newState();
    state.started = true;
    state.phase = "battle";
    [els.rewardPanel, els.deckPanel, els.glossaryPanel, els.endingPanel].forEach((panel) => panel.classList.add("hidden"));
    enterNode(0);
    openGame();
    audio.enable(true);
  }

  function continueGame() {
    if (!state.started) {
      showToast("没有可继续的卡牌存档，已为你开启新局。");
      startFresh();
      return;
    }
    openGame();
    audio.enable(true);
  }

  function openGame() {
    els.startScreen.classList.add("hidden");
    els.gameScreen.classList.remove("hidden");
    render();
  }

  function enterNode(index) {
    state.nodeIndex = Math.min(index, route.length - 1);
    state.removedThisEvent = false;
    const node = currentNode();
    const chapter = chapters[node.chapter];
    els.scene.style.setProperty("--scene-image", `url('${chapter.bg}')`);
    els.ambientLayer.className = `ambient-layer ${chapter.ambient.join(" ")}`;

    if (node.type === "combat" || node.type === "elite" || node.type === "boss") {
      beginCombat(node);
      return;
    }

    state.phase = node.type;
    state.combat = null;
    render();
  }

  function beginCombat(node) {
    const baseEnemy = enemies[node.enemy];
    const enemy = {
      ...baseEnemy,
      maxHp: baseEnemy.hp,
      hp: baseEnemy.hp,
      block: 0,
      strength: 0,
      vulnerable: 0,
      weak: 0
    };

    state.phase = "battle";
    state.combat = {
      enemy,
      turn: 1,
      maxEnergy: 3,
      energy: hasRelic("oarHead") ? 4 : 3,
      flower: hasRelic("peachCharm") ? 1 : 0,
      playerBlock: hasRelic("bambooToken") ? 4 : 0,
      playerWeak: 0,
      drawPile: shuffle([...state.deck]),
      discardPile: [],
      exhaustPile: [],
      hand: [],
      log: []
    };
    logLine("溪风卷起牌面。");
    drawCards(5);
    render();
  }

  function currentNode() {
    return route[state.nodeIndex];
  }

  function currentChapter() {
    return chapters[currentNode().chapter];
  }

  function hasRelic(id) {
    return state.relics.includes(id);
  }

  function render() {
    const node = currentNode();
    const chapter = currentChapter();
    els.gameScreen.dataset.phase = state.phase;
    els.scene.style.setProperty("--scene-image", `url('${chapter.bg}')`);
    els.runKicker.textContent = `第 ${state.nodeIndex + 1} / ${route.length} 步`;
    els.runTitle.textContent = node.title;
    els.nodeType.textContent = nodeLabel(node.type);
    els.encounterTitle.textContent = state.phase === "battle" ? state.combat.enemy.name : node.title;

    renderRoute();
    renderStats();
    if (state.phase === "battle" || state.phase === "reward") renderBattle();
    if (state.phase === "event" || state.phase === "rest") renderEvent();
    if (state.phase === "reward" && state.rewardChoices.length) renderReward();
    updateMusicForNode();
    saveState();
  }

  function renderRoute() {
    els.routeStrip.innerHTML = route
      .map((node, index) => {
        const stateClass = index < state.nodeIndex ? "done" : index === state.nodeIndex ? "current" : "";
        return `<span class="route-node ${stateClass}" title="${node.title}">${nodeIcon(node.type)}</span>`;
      })
      .join("");
  }

  function renderStats() {
    els.deckCount.textContent = state.deck.length;
    els.goldValue.textContent = state.gold;
    els.relicCount.textContent = state.relics.length;
  }

  function renderBattle() {
    const combat = state.combat;
    const enemy = combat.enemy;
    els.battlefield.classList.remove("hidden");
    els.eventStage.classList.add("hidden");
    els.enemyPortrait.src = enemy.image;
    els.enemyPortrait.alt = enemy.name;
    els.enemyName.textContent = enemy.name;
    els.enemyBlock.textContent = `甲 ${enemy.block}`;
    els.enemyHpBar.style.width = `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%`;
    els.enemyHpText.textContent = `${Math.max(0, enemy.hp)}/${enemy.maxHp}`;
    els.enemyStatus.textContent = statusText(enemy);
    els.intentText.textContent = getIntent(enemy, combat.turn).text;

    els.playerBlock.textContent = `甲 ${combat.playerBlock}`;
    els.playerHpBar.style.width = `${Math.max(0, (state.hp / state.maxHp) * 100)}%`;
    els.playerHpText.textContent = `${Math.max(0, state.hp)}/${state.maxHp}`;
    els.energyValue.textContent = `${combat.energy}/${combat.maxEnergy}`;
    els.flowerValue.textContent = combat.flower;
    els.drawCount.textContent = combat.drawPile.length;
    els.discardCount.textContent = combat.discardPile.length;
    els.combatLog.innerHTML = combat.log.slice(-4).map((line) => `<p>${line}</p>`).join("");
    els.hand.innerHTML = combat.hand.map((cardId, index) => renderCard(cardId, index)).join("");
    els.endTurn.disabled = state.phase !== "battle";

    Array.from(els.hand.querySelectorAll(".game-card")).forEach((button) => {
      button.addEventListener("click", () => playCard(Number(button.dataset.index)));
    });
  }

  function renderCard(cardId, index, compact = false) {
    const card = cards[cardId];
    const disabled = state.phase !== "battle" || card.unplayable || card.cost > state.combat.energy;
    const cost = card.cost === null ? "×" : card.cost;
    return `
      <button class="game-card ${card.rarity} ${compact ? "compact" : ""}" data-index="${index}" ${disabled ? "disabled" : ""}>
        <span class="card-cost">${cost}</span>
        <span class="card-type">${card.type}</span>
        <strong>${card.name}</strong>
        <p>${annotateText(card.text)}</p>
        <small>${card.tags.join(" · ")}</small>
      </button>
    `;
  }

  function renderEvent() {
    const node = currentNode();
    const event = events[node.event];
    els.battlefield.classList.add("hidden");
    els.eventStage.classList.remove("hidden");
    els.hand.innerHTML = "";
    els.endTurn.disabled = true;
    els.energyValue.textContent = "—";
    els.flowerValue.textContent = "—";
    els.drawCount.textContent = "0";
    els.discardCount.textContent = "0";
    els.eventStage.innerHTML = `
      <article class="event-card">
        <p class="panel-kicker">${node.type === "rest" ? "休整" : "奇遇"}</p>
        <h2>${event.title}</h2>
        <p>${event.body}</p>
        <div class="event-choices">
          ${event.choices
            .map(
              (choice) => `
                <button class="event-choice" data-action="${choice.action}">
                  <strong>${choice.label}</strong>
                  <span>${choice.detail}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </article>
    `;
    Array.from(els.eventStage.querySelectorAll(".event-choice")).forEach((button) => {
      button.addEventListener("click", () => resolveEvent(button.dataset.action));
    });
  }

  function playCard(handIndex) {
    if (state.phase !== "battle") return;
    const combat = state.combat;
    const cardId = combat.hand[handIndex];
    const card = cards[cardId];
    if (!card || card.unplayable || card.cost > combat.energy) return;

    combat.hand.splice(handIndex, 1);
    combat.energy -= card.cost;
    spawnCardPulse(card.type);
    applyCard(cardId);

    if (card.exhaust) combat.exhaustPile.push(cardId);
    else combat.discardPile.push(cardId);

    if (state.hp <= 0) {
      showEnding("fail");
      return;
    }

    if (combat.enemy.hp <= 0) {
      resolveVictory();
      return;
    }
    render();
  }

  function applyCard(cardId) {
    const combat = state.combat;
    switch (cardId) {
      case "oarStrike":
        dealDamage(6);
        break;
      case "poleGuard":
        gainBlock(5);
        break;
      case "followStream":
        gainBlock(2);
        drawCards(2);
        break;
      case "peachCut":
        dealDamage(8);
        gainFlower(1);
        break;
      case "bambooWall": {
        let block = 10;
        if (combat.flower > 0) {
          combat.flower -= 1;
          block += 5;
          logLine("花势化作竹影，护甲提升。");
        }
        gainBlock(block);
        break;
      }
      case "fishingNet":
        dealDamage(4);
        applyWeak(2);
        break;
      case "petalStep":
        gainFlower(2);
        drawCards(1);
        break;
      case "findLight":
        dealDamage(5);
        applyVulnerable(2);
        break;
      case "wineFeast":
        heal(6);
        drawCards(1);
        break;
      case "quietPond":
        gainBlock(8);
        heal(3);
        break;
      case "markPath":
        loseHp(2);
        gainEnergy(2);
        drawCards(1);
        break;
      case "springBurst": {
        const bonus = combat.flower * 4;
        dealDamage(4 + bonus);
        combat.flower = 0;
        break;
      }
      case "blossomStorm":
        for (let i = 0; i < 5; i += 1) dealDamage(4, true);
        logLine("落英连成一阵急雨。");
        break;
      case "fisherSong":
        gainEnergy(1);
        drawCards(3);
        break;
      default:
        break;
    }
  }

  function endTurn() {
    if (state.phase !== "battle") return;
    const combat = state.combat;
    while (combat.hand.length) {
      const cardId = combat.hand.shift();
      if (cards[cardId].exhaust || cards[cardId].type === "状态") combat.exhaustPile.push(cardId);
      else combat.discardPile.push(cardId);
    }
    enemyAction();
    if (state.hp <= 0) {
      showEnding("fail");
      return;
    }
    startPlayerTurn();
    render();
  }

  function startPlayerTurn() {
    const combat = state.combat;
    combat.turn += 1;
    combat.playerBlock = 0;
    combat.energy = combat.maxEnergy;
    reduceStatuses();
    drawCards(5);
    logLine(`第 ${combat.turn} 回合。`);
  }

  function enemyAction() {
    const combat = state.combat;
    const enemy = combat.enemy;
    const intent = getIntent(enemy, combat.turn);
    if (intent.type === "attack") enemyAttack(intent.amount);
    if (intent.type === "attackDebuff") {
      enemyAttack(intent.amount);
      combat.playerWeak += intent.weak || 1;
      logLine("你被扰乱，下一轮出牌略显迟滞。");
    }
    if (intent.type === "block") {
      enemy.block += intent.amount;
      spawnFx("shield", "enemy", `+${intent.amount}`);
      audio.sfx("block");
      logLine(`${enemy.name} 获得 ${intent.amount} 点护甲。`);
    }
    if (intent.type === "buff") {
      enemy.strength += intent.amount;
      spawnFx("debuff", "enemy", `力量 +${intent.amount}`);
      logLine(`${enemy.name} 蓄势，之后攻击 +${enemy.strength}。`);
    }
    if (intent.type === "curse") {
      for (let i = 0; i < intent.amount; i += 1) combat.discardPile.push("daze");
      spawnFx("mist-fx", "player", "迷雾");
      logLine("迷雾混入弃牌堆。");
    }
  }

  function enemyAttack(amount) {
    const combat = state.combat;
    const enemy = combat.enemy;
    let damage = amount + enemy.strength;
    if (enemy.weak > 0) damage = Math.floor(damage * 0.75);
    const blocked = Math.min(combat.playerBlock, damage);
    combat.playerBlock -= blocked;
    const taken = damage - blocked;
    state.hp -= taken;
    spawnFx("enemy-hit", "player", taken ? `-${taken}` : "挡");
    audio.sfx(taken ? "hit" : "block");
    logLine(`${enemy.name} 攻击 ${damage}，你受到 ${taken} 点伤害。`);
  }

  function dealDamage(amount, quiet = false) {
    const enemy = state.combat.enemy;
    let damage = amount;
    if (enemy.vulnerable > 0) damage = Math.ceil(damage * 1.5);
    const blocked = Math.min(enemy.block, damage);
    enemy.block -= blocked;
    const taken = damage - blocked;
    enemy.hp -= taken;
    spawnFx("slash", "enemy", taken ? `-${taken}` : "挡");
    audio.sfx(taken ? "slash" : "block");
    if (!quiet) logLine(`造成 ${taken} 点伤害。`);
  }

  function gainBlock(amount) {
    state.combat.playerBlock += amount;
    spawnFx("shield", "player", `+${amount}`);
    audio.sfx("block");
    logLine(`获得 ${amount} 点护甲。`);
  }

  function gainFlower(amount) {
    state.combat.flower += amount;
    spawnFx("petal", "player", `花势 +${amount}`);
    audio.sfx("petal");
    logLine(`花势 +${amount}。`);
  }

  function gainEnergy(amount) {
    state.combat.energy += amount;
    logLine(`灵息 +${amount}。`);
  }

  function applyWeak(amount) {
    state.combat.enemy.weak += amount;
    spawnFx("debuff", "enemy", `虚弱 ${amount}`);
    logLine(`施加 ${amount} 层虚弱。`);
  }

  function applyVulnerable(amount) {
    state.combat.enemy.vulnerable += amount;
    spawnFx("debuff", "enemy", `易伤 ${amount}`);
    logLine(`施加 ${amount} 层易伤。`);
  }

  function heal(amount) {
    const before = state.hp;
    state.hp = Math.min(state.maxHp, state.hp + amount);
    spawnFx("heal", "player", `+${state.hp - before}`);
    audio.sfx("heal");
    logLine(`回复 ${state.hp - before} 点生命。`);
  }

  function loseHp(amount) {
    state.hp -= amount;
    logLine(`失去 ${amount} 点生命。`);
  }

  function drawCards(amount) {
    const combat = state.combat;
    for (let i = 0; i < amount; i += 1) {
      if (!combat.drawPile.length) {
        if (!combat.discardPile.length) return;
        combat.drawPile = shuffle(combat.discardPile);
        combat.discardPile = [];
        logLine("弃牌堆洗回抽牌堆。");
      }
      combat.hand.push(combat.drawPile.pop());
    }
  }

  function reduceStatuses() {
    const enemy = state.combat.enemy;
    if (enemy.vulnerable > 0) enemy.vulnerable -= 1;
    if (enemy.weak > 0) enemy.weak -= 1;
    if (state.combat.playerWeak > 0) state.combat.playerWeak -= 1;
  }

  function resolveVictory() {
    const node = currentNode();
    const enemy = state.combat.enemy;
    const goldGain = enemy.gold + (hasRelic("hiddenMap") && node.type === "combat" ? 8 : 0);
    state.gold += goldGain;
    if (hasRelic("springJar")) state.hp = Math.min(state.maxHp, state.hp + 4);
    showToast(`胜利！获得 ${goldGain} 金币。`);

    if (node.relic) addRandomRelic();

    if (node.type === "boss") {
      showEnding("win");
      return;
    }

    state.phase = "reward";
    state.rewardChoices = generateRewards();
    audio.sfx("win");
    renderReward();
    saveState();
  }

  function renderReward() {
    els.rewardPanel.classList.remove("hidden");
    els.rewardTitle.textContent = "选择一张牌加入牌库";
    els.rewardOptions.innerHTML = state.rewardChoices
      .map((cardId, index) => `<div>${renderCard(cardId, index, true)}</div>`)
      .join("");
    Array.from(els.rewardOptions.querySelectorAll(".game-card")).forEach((button) => {
      button.disabled = false;
      button.addEventListener("click", () => chooseReward(state.rewardChoices[Number(button.dataset.index)]));
    });
    renderStats();
  }

  function chooseReward(cardId) {
    state.deck.push(cardId);
    closeReward();
    advanceNode();
  }

  function skipReward() {
    closeReward();
    advanceNode();
  }

  function closeReward() {
    els.rewardPanel.classList.add("hidden");
    state.rewardChoices = [];
  }

  function advanceNode() {
    const next = state.nodeIndex + 1;
    if (next >= route.length) {
      showEnding("win");
      return;
    }
    enterNode(next);
  }

  function resolveEvent(action) {
    if (action === "heal18") healOutside(18);
    if (action === "heal24") healOutside(24);
    if (action === "relicPeach") addRelic("peachCharm");
    if (action === "relicOar") addRelic("oarHead");
    if (action === "relicJar") addRelic("springJar");
    if (action === "relicMap") addRelic("hiddenMap");
    if (action === "goldRisk") {
      state.gold += 35;
      state.hp = Math.max(1, state.hp - 8);
      showToast("你带走了一点现实的重量。");
    }
    if (action === "removeBasic") removeBasicCard();
    if (action === "rareRisk") {
      const rare = randomChoice(["springBurst", "blossomStorm", "fisherSong"]);
      state.deck.push(rare);
      state.hp = Math.max(1, state.hp - 10);
      showToast(`获得稀有牌：${cards[rare].name}`);
    }
    advanceNode();
  }

  function healOutside(amount) {
    const before = state.hp;
    state.hp = Math.min(state.maxHp, state.hp + amount);
    showToast(`回复 ${state.hp - before} 点生命。`);
  }

  function addRelic(id) {
    if (!state.relics.includes(id)) {
      state.relics.push(id);
      showToast(`获得遗物：${relics[id].name}`);
    } else {
      state.gold += 20;
      showToast("已有该遗物，转化为 20 金币。");
    }
  }

  function addRandomRelic() {
    const available = Object.keys(relics).filter((id) => !state.relics.includes(id));
    if (!available.length) {
      state.gold += 25;
      showToast("遗物已满，转化为 25 金币。");
      return;
    }
    addRelic(randomChoice(available));
  }

  function removeBasicCard() {
    const index = state.deck.findIndex((id) => id === "oarStrike" || id === "poleGuard");
    if (index >= 0) {
      const [removed] = state.deck.splice(index, 1);
      showToast(`移除：${cards[removed].name}`);
    } else {
      state.gold += 15;
      showToast("没有基础牌可移除，获得 15 金币。");
    }
  }

  function renderDeck() {
    const counts = state.deck.reduce((map, id) => {
      map[id] = (map[id] || 0) + 1;
      return map;
    }, {});
    els.deckList.innerHTML = Object.entries(counts)
      .sort(([a], [b]) => cards[a].cost - cards[b].cost || cards[a].name.localeCompare(cards[b].name, "zh-CN"))
      .map(
        ([id, count]) => `
          <article class="deck-row">
            <span class="deck-cost">${cards[id].cost === null ? "×" : cards[id].cost}</span>
            <strong>${cards[id].name}</strong>
            <em>${cards[id].type}</em>
            <p>${annotateText(cards[id].text)}</p>
            <b>×${count}</b>
          </article>
        `
      )
      .join("");
  }

  function showDeck() {
    renderDeck();
    els.deckPanel.classList.remove("hidden");
  }

  function showGlossary() {
    els.glossaryList.innerHTML = Object.entries(glossary)
      .map(
        ([term, body]) => `
          <article class="glossary-item">
            <strong>${term}</strong>
            <p>${body}</p>
          </article>
        `
      )
      .join("");
    els.glossaryPanel.classList.remove("hidden");
  }

  function showEnding(result) {
    state.phase = "ended";
    state.started = false;
    saveState();
    els.endingPanel.classList.remove("hidden");
    if (result === "win") {
      els.endingTitle.textContent = "抵达桃源";
      els.endingBody.textContent = `你带着 ${state.deck.length} 张牌、${state.relics.length} 件遗物穿过迷雾。桃花落下时，路并没有消失，只是变成了下一局的开端。`;
    } else if (result === "abandon") {
      els.endingTitle.textContent = "离开溪流";
      els.endingBody.textContent = "你收起短棹，暂时离开这条变幻的溪水。下一局可以重新构筑路线。";
    } else {
      els.endingTitle.textContent = "迷失归途";
      els.endingBody.textContent = "生命归零，雾气合拢。你记得桃花的颜色，却暂时找不到回到桃源的路。";
    }
    updateMusicForNode();
  }

  function getIntent(enemy, turn) {
    return enemy.intents[(turn - 1) % enemy.intents.length];
  }

  function statusText(enemy) {
    const parts = [];
    if (enemy.vulnerable > 0) parts.push(`易伤 ${enemy.vulnerable}`);
    if (enemy.weak > 0) parts.push(`虚弱 ${enemy.weak}`);
    if (enemy.strength > 0) parts.push(`力量 +${enemy.strength}`);
    return parts.join(" · ");
  }

  function nodeLabel(type) {
    return {
      combat: "普通遭遇",
      elite: "精英遭遇",
      event: "奇遇",
      rest: "休整",
      boss: "最终遭遇"
    }[type];
  }

  function nodeIcon(type) {
    return {
      combat: "战",
      elite: "煞",
      event: "遇",
      rest: "息",
      boss: "终"
    }[type];
  }

  function generateRewards() {
    const picks = new Set();
    while (picks.size < 3) {
      const roll = Math.random();
      const rarity = roll > 0.84 ? "rare" : roll > 0.48 ? "uncommon" : "common";
      const pool = rewardPool.filter((id) => cards[id].rarity === rarity);
      picks.add(randomChoice(pool));
    }
    return [...picks];
  }

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function randomChoice(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function logLine(line) {
    if (!state.combat) return;
    state.combat.log.push(line);
    if (state.combat.log.length > 18) state.combat.log.shift();
  }

  function annotateText(text) {
    const terms = Object.keys(glossary).sort((a, b) => b.length - a.length);
    const pattern = new RegExp(terms.map(escapeRegExp).join("|"), "g");
    return escapeHtml(text).replace(pattern, (term) => `<span class="keyword" title="${escapeHtml(glossary[term])}">${term}</span>`);
  }

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function spawnFx(kind, target, text) {
    if (!els.fxLayer) return;
    const fx = document.createElement("span");
    fx.className = `battle-fx ${kind} ${target}`;
    fx.textContent = text || "";
    els.fxLayer.appendChild(fx);
    window.setTimeout(() => fx.remove(), 760);
  }

  function spawnCardPulse(type) {
    const className = type === "攻击" ? "pulse-attack" : type === "技能" ? "pulse-skill" : "pulse-status";
    els.battlefield.classList.add(className);
    window.setTimeout(() => els.battlefield.classList.remove(className), 280);
  }

  function updateMusicForNode() {
    if (state.phase === "ended") {
      audio.setTrack("ambient");
      return;
    }
    const node = currentNode();
    if (node.type === "boss") audio.setTrack("boss");
    else if (node.type === "combat" || node.type === "elite") audio.setTrack("battle");
    else audio.setTrack("ambient");
  }

  function createAudioController() {
    const tracks = {};
    let enabled = false;
    let current = null;
    let context = null;

    function ensureTracks() {
      if (typeof Audio === "undefined") return;
      Object.entries(musicSources).forEach(([key, src]) => {
        if (tracks[key]) return;
        const track = new Audio(src);
        track.loop = true;
        track.preload = "auto";
        track.volume = 0;
        tracks[key] = track;
      });
    }

    function setTrack(key) {
      ensureTracks();
      current = key;
      if (!enabled || !tracks[key]) return;
      Object.entries(tracks).forEach(([trackKey, track]) => {
        const target = trackKey === key ? 0.34 : 0;
        if (trackKey === key) {
          track.play().catch(() => {
            enabled = false;
            renderMusicState();
          });
        }
        fadeVolume(track, target);
      });
      renderMusicState();
    }

    function enable(force) {
      ensureTracks();
      enabled = force === undefined ? true : force;
      if (enabled) setTrack(current || "ambient");
      else Object.values(tracks).forEach((track) => fadeVolume(track, 0, true));
      renderMusicState();
    }

    function toggle() {
      enable(!enabled);
    }

    function fadeVolume(track, target, pauseAtEnd = false) {
      const step = () => {
        const diff = target - track.volume;
        if (Math.abs(diff) < 0.02) {
          track.volume = target;
          if (pauseAtEnd || target === 0) track.pause();
          return;
        }
        track.volume = Math.max(0, Math.min(0.45, track.volume + diff * 0.22));
        window.setTimeout(step, 60);
      };
      step();
    }

    function sfx(type) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!enabled || !Context) return;
      context = context || new Context();
      const now = context.currentTime;
      const gain = context.createGain();
      const osc = context.createOscillator();
      gain.connect(context.destination);
      osc.connect(gain);
      osc.type = type === "block" ? "triangle" : type === "heal" || type === "petal" || type === "win" ? "sine" : "sawtooth";
      const freq = { slash: 260, hit: 130, block: 180, heal: 520, petal: 660, win: 740 }[type] || 260;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(type === "win" ? 0.18 : 0.1, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(type === "hit" ? 70 : freq * 1.5, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.34);
    }

    function renderMusicState() {
      if (els.musicState) els.musicState.textContent = enabled ? "开" : "关";
      if (els.toggleMusic) els.toggleMusic.classList.toggle("active", enabled);
    }

    return { setTrack, enable, toggle, sfx };
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    toastTimer = window.setTimeout(() => els.toast.classList.add("hidden"), 2400);
  }

  function bindEvents() {
    els.startGame.addEventListener("click", startFresh);
    els.continueGame.addEventListener("click", continueGame);
    els.endTurn.addEventListener("click", endTurn);
    els.skipReward.addEventListener("click", skipReward);
    els.openDeck.addEventListener("click", showDeck);
    els.openGlossary.addEventListener("click", showGlossary);
    els.toggleMusic.addEventListener("click", audio.toggle);
    els.restartGame.addEventListener("click", startFresh);
    els.abandonRun.addEventListener("click", () => showEnding("abandon"));
    document.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => button.closest(".side-panel").classList.add("hidden"));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        document.querySelectorAll(".side-panel").forEach((panel) => panel.classList.add("hidden"));
      }
      if (event.key === "Enter" && state.phase === "battle") endTurn();
    });
  }

  bindEvents();
  if (state.started) els.continueGame.classList.add("has-save");
})();
