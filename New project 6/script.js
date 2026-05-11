const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const storyCanvas = document.getElementById("storyCanvas");
const storyCtx = storyCanvas.getContext("2d");

const ui = {
  hud: document.getElementById("hud"),
  score: document.getElementById("scoreText"),
  level: document.getElementById("levelText"),
  budget: document.getElementById("budgetText"),
  time: document.getElementById("timeText"),
  integrity: document.getElementById("integrityText"),
  strengthFill: document.getElementById("strengthFill"),
  missionPanel: document.getElementById("choicePanel"),
  missionText: document.getElementById("roundText"),
  levelGoal: document.getElementById("levelGoalText"),
  start: document.getElementById("startScreen"),
  cinematic: document.getElementById("cinematicScreen"),
  cinematicLabel: document.getElementById("cinematicLabel"),
  cinematicTitle: document.getElementById("cinematicTitle"),
  cinematicText: document.getElementById("cinematicText"),
  cinematicProgress: document.getElementById("cinematicProgress"),
  story: document.getElementById("storyScreen"),
  pause: document.getElementById("pauseScreen"),
  over: document.getElementById("gameOverScreen"),
  how: document.getElementById("howScreen"),
  resultLabel: document.getElementById("resultLabel"),
  resultTitle: document.getElementById("resultTitle"),
  resultMessage: document.getElementById("resultMessage"),
  finalScore: document.getElementById("finalScore"),
  finalHighScore: document.getElementById("finalHighScore"),
  startHighScore: document.getElementById("startHighScore")
};

const buttons = {
  start: document.getElementById("startButton"),
  storyStart: document.getElementById("storyStartButton"),
  cinematicStart: document.getElementById("cinematicStartButton"),
  skipCinematic: document.getElementById("skipCinematicButton"),
  closeStory: document.getElementById("closeStoryButton"),
  how: document.getElementById("howButton"),
  closeHow: document.getElementById("closeHowButton"),
  pause: document.getElementById("pauseButton"),
  music: document.getElementById("musicButton"),
  resume: document.getElementById("resumeButton"),
  restart: document.getElementById("restartButton"),
  restartPause: document.getElementById("restartFromPauseButton"),
  backToStart: document.getElementById("backToStartButton")
};

const itemTypes = {
  material: {
    label: "Baja Legal",
    color: "#1cad6f",
    icon: "beam",
    image: "material",
    score: 90,
    progress: 8,
    integrity: 1,
    budget: 2,
    message: "Material legal memperkuat proyek."
  },
  fund: {
    label: "Semen Standar",
    color: "#2675ff",
    icon: "bag",
    image: "fund",
    score: 80,
    progress: 7,
    integrity: 2,
    budget: 1,
    message: "Semen standar menambah progres konstruksi."
  },
  bribe: {
    label: "Suap Dana",
    color: "#f5b642",
    icon: "envelope",
    image: "bribe",
    score: -70,
    progress: -7,
    integrity: -18,
    budget: -5,
    message: "Suap dana membuat progres proyek mundur."
  },
  fake: {
    label: "Material Palsu",
    color: "#c53d4a",
    icon: "crack",
    image: "fake",
    score: -85,
    progress: -9,
    integrity: -12,
    budget: -2,
    message: "Material palsu membuat proyek rapuh."
  }
};

const levels = [
  {
    name: "Level 1: Pondasi Bersih",
    project: "bridge",
    background: "backgroundBridge",
    projectLabel: "Jembatan Desa",
    goal: "Bangun jembatan agar warga bisa menyeberang",
    spawnInterval: 0.94,
    duration: 60,
    fallSpeed: 118,
    badChance: 0.13,
    fundChance: 0.28,
    rewardBudget: 26,
    message: "Level 1: bangun jembatan desa dengan material legal.",
    theme: {
      sky: ["#bfefff", "#e9f8e7", "#ffe0a7"],
      river: ["#37b9d6", "#126eac"],
      ground: "#78bf6a",
      bank: "#5aa153",
      bridge: "#8b5a36",
      houses: ["#f5b642", "#18a999", "#e84d5b"]
    }
  },
  {
    name: "Level 2: Rumah Layak Warga",
    project: "house",
    background: "backgroundHouse",
    projectLabel: "Rumah Warga",
    goal: "Bangun rumah layak sebelum warga tiba di lokasi",
    spawnInterval: 0.82,
    duration: 58,
    fallSpeed: 146,
    badChance: 0.21,
    fundChance: 0.29,
    rewardBudget: 22,
    message: "Level 2: bangun rumah warga yang layak dan aman.",
    theme: {
      sky: ["#d6f7ff", "#e7f1ff", "#ffd9a1"],
      river: ["#4aa5e8", "#254fba"],
      ground: "#8ac45f",
      bank: "#6aa34b",
      bridge: "#7a6540",
      houses: ["#ffcc4d", "#2b83ff", "#ff6b6b"]
    }
  },
  {
    name: "Level 3: Jalan Akses Pasar",
    project: "road",
    background: "backgroundRoad",
    projectLabel: "Jalan Desa",
    goal: "Aspal jalan desa sebelum warga mencapai ruas rusak",
    spawnInterval: 0.72,
    duration: 56,
    fallSpeed: 170,
    badChance: 0.28,
    fundChance: 0.27,
    rewardBudget: 18,
    message: "Level 3: perbaiki jalan desa. Hindari suap dan material palsu.",
    theme: {
      sky: ["#ffd7b5", "#ffe8c7", "#ccebd2"],
      river: ["#23b8c7", "#0b7f92"],
      ground: "#74b86d",
      bank: "#4d965f",
      bridge: "#665f4b",
      houses: ["#f08a4b", "#30b8a6", "#d95780"]
    }
  },
  {
    name: "Level 4: Sekolah Aman",
    project: "school",
    background: "backgroundSchool",
    projectLabel: "Sekolah",
    goal: "Selesaikan sekolah sebelum anak-anak sampai ke area belum jadi",
    spawnInterval: 0.62,
    duration: 54,
    fallSpeed: 198,
    badChance: 0.34,
    fundChance: 0.24,
    rewardBudget: 14,
    message: "Level 4: bangun sekolah aman. Item jatuh lebih cepat.",
    theme: {
      sky: ["#97c7d8", "#b8ced4", "#d8d5bd"],
      river: ["#2d94ba", "#185a8c"],
      ground: "#5fa866",
      bank: "#3e8350",
      bridge: "#705244",
      houses: ["#e0a33c", "#158f87", "#cf4e58"]
    }
  },
  {
    name: "Level 5: Pos Kesehatan",
    project: "clinic",
    background: "backgroundClinic",
    projectLabel: "Pos Kesehatan",
    goal: "Tuntaskan pos kesehatan saat audit publik berlangsung",
    spawnInterval: 0.54,
    duration: 52,
    fallSpeed: 226,
    badChance: 0.40,
    fundChance: 0.22,
    rewardBudget: 0,
    message: "Level 5: ujian akhir. Jaga integritas sampai pos kesehatan selesai.",
    theme: {
      sky: ["#f5c8b0", "#d8c6df", "#b7d7d9"],
      river: ["#1e89b4", "#123d74"],
      ground: "#689b58",
      bank: "#416f41",
      bridge: "#5f4b45",
      houses: ["#d88f32", "#0f7f9a", "#b9425a"]
    }
  }
];

const input = {
  left: false,
  right: false
};

let width = 0;
let height = 0;
let dpr = 1;
let lastTime = 0;
let scene = "start";
let storyTime = 0;
let storyClock = 0;
let highScore = Number(localStorage.getItem("bridgeSafeHighScore") || 0);
let musicEnabled = localStorage.getItem("bridgeSafeMusicEnabled") !== "false";

const game = createInitialState();
const assets = createAssetLibrary();
const audio = createGameAudio();

function createInitialState() {
  return {
    score: 0,
    budget: 40,
    integrity: 100,
    progress: 0,
    levelIndex: 0,
    difficulty: 1,
    elapsed: 0,
    timeLeft: levels[0].duration,
    spawnTimer: 0.35,
    message: "Ambil item bersih. Hindari korupsi.",
    messageTimer: 2.6,
    hintTimer: 5,
    player: { x: 0, y: 0, width: 94, height: 28, speed: 520 },
    items: [],
    particles: [],
    clouds: [],
    villagers: [],
    celebration: {
      active: false,
      timer: 0,
      nextLevelIndex: 0,
      final: false
    },
    quake: 0,
    ended: false
  };
}

function createAssetLibrary() {
  const paths = {
    background: "assets/background/village-map.svg",
    backgroundBridge: "assets/background/bridge-river-bg.svg",
    backgroundHouse: "assets/background/housing-village-bg.svg",
    backgroundRoad: "assets/background/market-road-bg.svg",
    backgroundDrainage: "assets/background/rice-drainage-bg.svg",
    backgroundSchool: "assets/background/school-yard-bg.svg",
    backgroundClinic: "assets/background/clinic-village-bg.svg",
    bridge: "assets/bridge/wooden-bridge.svg",
    projectHouse: "assets/projects/house-project.svg",
    projectRoad: "assets/projects/road-project.svg",
    projectDrainage: "assets/projects/drainage-project.svg",
    projectSchool: "assets/projects/school-project.svg",
    projectClinic: "assets/projects/clinic-project.svg",
    worker: "assets/animation/worker-run.svg",
    villager: "assets/characters/villager-walk.svg",
    villagerMale: "assets/characters/villager-male.svg",
    villagerFemale: "assets/characters/villager-female.svg",
    schoolChild: "assets/characters/school-child.svg",
    healthWorker: "assets/characters/health-worker.svg",
    marketCitizen: "assets/characters/market-citizen.svg",
    vfx: "assets/vfx/clean-burst.svg",
    material: "assets/items/steel-beam.svg",
    fund: "assets/items/cement-bag.svg",
    bribe: "assets/items/bribe-envelope.svg",
    fake: "assets/items/fake-material.svg",
    houseYellow: "assets/houses/yellow-house.svg",
    houseTeal: "assets/houses/teal-house.svg",
    houseRed: "assets/houses/red-house.svg",
    houseBlueStilt: "assets/houses/blue-stilt-house.svg"
  };
  const images = {};

  for (const [key, path] of Object.entries(paths)) {
    const image = new Image();
    image.src = path;
    images[key] = image;
  }

  return { images, paths };
}

function createGameAudio() {
  const sfxPaths = {
    click: "assets/sfx/click.wav",
    good: "assets/sfx/good.wav",
    bad: "assets/sfx/bad.wav",
    win: "assets/sfx/win.wav",
    lose: "assets/sfx/lose.wav"
  };
  const sfx = Object.fromEntries(
    Object.entries(sfxPaths).map(([name, path]) => {
      const sound = new Audio(path);
      sound.preload = "auto";
      sound.volume = name === "bad" || name === "lose" ? 0.36 : 0.42;
      return [name, sound];
    })
  );
  const bgm = new Audio("assets/bgm/clean-project-loop.wav");
  bgm.loop = true;
  bgm.volume = 0.18;

  function play(name) {
    const base = sfx[name];
    if (!base) return;
    const sound = base.cloneNode();
    sound.volume = base.volume;
    sound.play().catch(() => {});
  }

  return {
    click: () => play("click"),
    good: () => play("good"),
    bad: () => play("bad"),
    win: () => play("win"),
    lose: () => play("lose"),
    startBgm: () => {
      if (musicEnabled) bgm.play().catch(() => {});
    },
    pauseBgm: () => bgm.pause(),
    stopBgm: () => {
      bgm.pause();
      bgm.currentTime = 0;
    }
  };
}

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  game.player.x = clamp(game.player.x || width * 0.5, 56, width - 56);
  seedClouds();
  resizeStoryCanvas();
}

function resizeStoryCanvas() {
  const rect = storyCanvas.getBoundingClientRect();
  const storyDpr = Math.min(window.devicePixelRatio || 1, 2);
  storyCanvas.width = Math.max(1, Math.floor(rect.width * storyDpr));
  storyCanvas.height = Math.max(1, Math.floor(rect.height * storyDpr));
  storyCtx.setTransform(storyDpr, 0, 0, storyDpr, 0, 0);
}

function seedClouds() {
  game.clouds = Array.from({ length: Math.max(7, Math.floor(width / 150)) }, () => ({
    x: Math.random() * width,
    y: 58 + Math.random() * height * 0.25,
    speed: 8 + Math.random() * 22,
    size: 42 + Math.random() * 58,
    alpha: 0.2 + Math.random() * 0.22
  }));
}

function resetGame() {
  Object.assign(game, createInitialState());
  game.player.x = width * 0.5;
  game.player.y = playerY();
  resetVillagers();
  seedClouds();
  updateHud();
  setMessage(levels[0].message, 2.6);
}

function setScene(nextScene) {
  scene = nextScene;
  ui.start.classList.toggle("active", scene === "start");
  ui.cinematic.classList.toggle("active", scene === "cinematic");
  ui.story.classList.toggle("active", scene === "story");
  ui.pause.classList.toggle("active", scene === "paused");
  ui.over.classList.toggle("active", scene === "gameover");
  ui.how.classList.toggle("active", scene === "how");

  const inGame = scene === "playing" || scene === "paused";
  ui.hud.style.opacity = inGame ? "1" : "0";
  ui.hud.style.pointerEvents = inGame ? "auto" : "none";
  ui.missionPanel.classList.toggle("hidden", !inGame);

  if (scene === "cinematic") {
    storyTime = 0;
    storyClock = performance.now();
    resizeStoryCanvas();
  }
}

function startGame() {
  audio.click();
  resetGame();
  lastTime = performance.now();
  setScene("playing");
  audio.startBgm();
}

function pauseGame() {
  if (scene !== "playing") return;
  audio.click();
  setScene("paused");
  audio.pauseBgm();
}

function resumeGame() {
  audio.click();
  lastTime = performance.now();
  setScene("playing");
  audio.startBgm();
}

function update(dt) {
  updateBackground(dt);
  updateParticles(dt);

  if (scene !== "playing" || game.ended) return;

  if (game.celebration.active) {
    updateLevelCelebration(dt);
    updateHud();
    return;
  }

  game.elapsed += dt;
  game.difficulty = 1 + game.levelIndex * 0.62 + game.elapsed / 34 + game.progress / 160;
  game.messageTimer = Math.max(0, game.messageTimer - dt);
  game.hintTimer = Math.max(0, game.hintTimer - dt);
  game.quake *= Math.pow(0.0008, dt);
  game.timeLeft = Math.max(0, game.timeLeft - dt);

  updatePlayer(dt);
  spawnItems(dt);
  updateItems(dt);
  updateVillagers(dt);
  updateHud();

  if (game.integrity <= 0) {
    endGame(false, "Integritas proyek habis karena terlalu banyak korupsi.");
  }

  if (game.progress >= 100) {
    game.progress = 100;
    completeLevel();
  }

  if (game.timeLeft <= 0 && game.progress < 100) {
    game.quake = 9;
    endGame(false, `Waktu habis. Warga sudah membutuhkan ${levels[game.levelIndex].projectLabel.toLowerCase()}, tetapi proyek belum selesai.`);
  }
}

function updatePlayer(dt) {
  const axis = Number(input.right) - Number(input.left);
  game.player.x += axis * game.player.speed * dt;
  game.player.x = clamp(game.player.x, 54, width - 54);
  game.player.y = playerY();
}

function spawnItems(dt) {
  game.spawnTimer -= dt;
  const level = levels[game.levelIndex];
  const interval = Math.max(0.32, level.spawnInterval - game.difficulty * 0.035);
  if (game.spawnTimer > 0) return;

  game.spawnTimer = interval;
  const roll = Math.random();
  const badLine = level.badChance;
  const fundLine = badLine + level.fundChance;
  let type = "material";
  if (roll < badLine) type = Math.random() > 0.5 ? "bribe" : "fake";
  else if (roll < fundLine) type = "fund";

  game.items.push({
    type,
    x: 42 + Math.random() * (width - 84),
    y: -36,
    size: 31,
    vy: level.fallSpeed + game.difficulty * 22 + Math.random() * 66,
    spin: Math.random() * Math.PI,
    spinSpeed: -3 + Math.random() * 6
  });
}

function updateItems(dt) {
  for (const item of game.items) {
    item.y += item.vy * dt;
    item.spin += item.spinSpeed * dt;

    if (collidesWithPlayer(item)) {
      collectItem(item);
      item.collected = true;
    } else if (item.y > height + 60) {
      item.missed = true;
      if (item.type === "material" || item.type === "fund") {
        missLegalItem(item);
      }
    }
  }

  game.items = game.items.filter((item) => !item.collected && !item.missed);
}

function missLegalItem(item) {
  const config = itemTypes[item.type];
  game.score = Math.max(0, game.score - 45);
  game.progress = clamp(game.progress - 4, 0, 100);
  game.integrity = clamp(game.integrity - 3, 0, 100);
  setMessage(`${config.label} terlewat. Proyek melambat.`, 1.25);
  burst(item.x, height - 72, "#e84d5b", 10);
  audio.bad();
}

function collectItem(item) {
  const config = itemTypes[item.type];
  const progressMultiplier = 1 - game.levelIndex * 0.08;
  game.score = Math.max(0, game.score + config.score);
  game.progress = clamp(game.progress + config.progress * progressMultiplier, 0, 100);
  game.integrity = clamp(game.integrity + config.integrity, 0, 100);
  game.budget = Math.max(0, game.budget + config.budget);
  setMessage(config.message, 1.2);

  const good = config.score > 0;
  burst(item.x, item.y, config.color, good ? 16 : 22);
  audio[good ? "good" : "bad"]();

  if (!good) {
    game.quake = 7;
  }
}

function completeLevel() {
  const current = levels[game.levelIndex];
  game.score += Math.round(350 + game.integrity * 2 + game.budget * 2);
  burst(width * 0.5, bridgeY() - 70, "#f5b642", 34);

  game.items = [];
  game.celebration.active = true;
  game.celebration.timer = 0;
  game.celebration.nextLevelIndex = game.levelIndex + 1;
  game.celebration.final = game.levelIndex >= levels.length - 1;
  game.budget += current.rewardBudget;
  prepareCelebrationVillagers();
  setMessage(`${current.projectLabel} selesai! Warga bisa memakai fasilitas dengan aman.`, 3);
  audio.win();
}

function updateLevelCelebration(dt) {
  game.celebration.timer += dt;
  game.messageTimer = Math.max(0, game.messageTimer - dt);
  updateVillagers(dt, { safeMode: true });

  if (Math.random() < dt * 18) {
    const x = bridgeRight() - 40 + Math.random() * 110;
    const y = bridgeY() - 26 - Math.random() * 70;
    burst(x, y, Math.random() > 0.5 ? "#f5b642" : "#1cad6f", 3);
  }

  const allCrossed = game.villagers.every((person) => person.x > bridgeRight() + 24);
  if (!allCrossed && game.celebration.timer < 5.2) return;

  if (game.celebration.final) {
    endGame(true, "Lima proyek desa selesai. Fasilitas publik aman, kuat, dan dana dipakai dengan benar.");
    return;
  }

  game.levelIndex = game.celebration.nextLevelIndex;
  game.progress = 0;
  game.elapsed = 0;
  game.timeLeft = levels[game.levelIndex].duration;
  game.spawnTimer = 1.15;
  game.celebration.active = false;
  resetVillagers();
  game.hintTimer = 5;
  setMessage(levels[game.levelIndex].message, 3);
}

function collidesWithPlayer(item) {
  const px = game.player.x - game.player.width * 0.5;
  const py = game.player.y - game.player.height * 0.5;
  return (
    item.x + item.size * 0.5 > px &&
    item.x - item.size * 0.5 < px + game.player.width &&
    item.y + item.size * 0.5 > py &&
    item.y - item.size * 0.5 < py + game.player.height
  );
}

function updateBackground(dt) {
  for (const cloud of game.clouds) {
    cloud.x += cloud.speed * dt;
    if (cloud.x - cloud.size > width + 30) {
      cloud.x = -cloud.size - Math.random() * 160;
      cloud.y = 56 + Math.random() * height * 0.25;
    }
  }
}

function resetVillagers() {
  const left = bridgeLeft();
  const level = levels[game.levelIndex];
  const spacing = Math.max(38, bridgeWidth() / (9 + game.levelIndex));
  const speed = bridgeWidth() / level.duration;
  const count = 7 + game.levelIndex;
  game.villagers = Array.from({ length: count }, (_, index) => ({
    x: left - 80 - index * spacing,
    y: bridgeY() + Math.random() * 18 - 9,
    speed,
    bob: Math.random() * Math.PI * 2,
    variant: index % 2,
    role: villagerRoleForLevel(level.project, index),
    lead: index === 0
  }));
}

function prepareCelebrationVillagers() {
  const left = bridgeLeft();
  const spacing = Math.max(34, bridgeWidth() / 11);
  game.villagers = Array.from({ length: 9 }, (_, index) => ({
    x: left - 35 - index * spacing,
    y: bridgeY() + Math.random() * 18 - 9,
    speed: 92 + Math.random() * 24,
    bob: Math.random() * Math.PI * 2,
    variant: index % 2,
    role: villagerRoleForLevel(levels[game.levelIndex].project, index),
    lead: index === 0,
    cheering: false
  }));
}

function villagerRoleForLevel(project, index) {
  if (project === "school") return "schoolChild";
  if (project === "clinic") return index % 3 === 0 ? "healthWorker" : "villager";
  if (project === "road") return "marketCitizen";
  return "villager";
}

function updateVillagers(dt, options = {}) {
  const left = bridgeLeft();
  const right = bridgeRight();
  const builtEdge = left + bridgeWidth() * (game.progress / 100);

  for (const person of game.villagers) {
    person.x += person.speed * dt;
    person.y = bridgeY() + (person.lead ? 0 : Math.sin(person.bob * 0.5) * 8);
    person.bob += dt * 8;

    if (!options.safeMode && person.x > left + 12 && person.x > builtEdge - 6 && game.progress < 100) {
      game.quake = 9;
      endGame(false, `Warga sudah sampai ke bagian ${levels[game.levelIndex].projectLabel.toLowerCase()} yang belum selesai. Proyek gagal karena belum aman dipakai.`);
      return;
    }

    if (person.x > right + 44) {
      if (options.safeMode) {
        person.cheering = true;
        person.speed = 0;
        person.x = right + 48 + Math.random() * 72;
        person.y = bridgeY() + 50 + Math.random() * 22;
      } else {
        person.x = left - 220 - Math.random() * 90;
        person.lead = false;
      }
    }
  }
}

function endGame(won, reason) {
  if (game.ended) return;
  game.ended = true;
  game.score += won ? Math.round(game.integrity * 7 + game.budget * 4) : 0;
  highScore = Math.max(highScore, game.score);
  localStorage.setItem("bridgeSafeHighScore", String(highScore));

  audio[won ? "win" : "lose"]();
  ui.resultLabel.textContent = won ? "Proyek Bersih" : "Proyek Bermasalah";
  ui.resultTitle.textContent = won ? "Proyek Desa Aman!" : "Korupsi Merugikan";
  ui.resultMessage.textContent = reason;
  ui.finalScore.textContent = Math.round(game.score);
  ui.finalHighScore.textContent = highScore;
  ui.startHighScore.textContent = highScore;
  audio.stopBgm();

  setTimeout(() => setScene("gameover"), won ? 700 : 250);
}

function setMessage(text, duration) {
  game.message = text;
  game.messageTimer = duration;
}

function toggleMusic() {
  musicEnabled = !musicEnabled;
  localStorage.setItem("bridgeSafeMusicEnabled", String(musicEnabled));
  updateMusicButton();
  if (musicEnabled && scene === "playing") audio.startBgm();
  else audio.pauseBgm();
  audio.click();
}

function updateMusicButton() {
  buttons.music.classList.toggle("is-off", !musicEnabled);
  buttons.music.setAttribute("aria-pressed", String(musicEnabled));
  buttons.music.setAttribute("aria-label", musicEnabled ? "Musik aktif" : "Musik mati");
}

function updateParticles(dt) {
  for (const particle of game.particles) {
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 60 * dt;
    particle.life -= dt;
  }
  game.particles = game.particles.filter((particle) => particle.life > 0);
}

function burst(x, y, color, count) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 34 + Math.random() * 115;
    game.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 2 + Math.random() * 3,
      color,
      spark: Math.random() < 0.16,
      life: 0.35 + Math.random() * 0.6
    });
  }
}

function draw() {
  const shakeX = (Math.random() - 0.5) * game.quake;
  const shakeY = (Math.random() - 0.5) * game.quake;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(shakeX, shakeY);
  drawSky();
  if (levels[game.levelIndex].project === "bridge") {
    drawRiver();
    drawVillage();
  }
  drawBridge();
  drawVillagers();
  drawItems();
  drawPlayer();
  drawParticles();
  drawMessage();
  ctx.restore();

  if (scene === "cinematic") {
    drawStoryVideo();
  }
}

function drawStoryVideo() {
  const w = storyCanvas.clientWidth || 960;
  const h = storyCanvas.clientHeight || 540;
  const total = 27;
  const now = performance.now();
  const storyDt = Math.min(0.08, (now - storyClock) / 1000 || 1 / 60);
  storyClock = now;
  storyTime = Math.min(total, storyTime + storyDt);
  const progress = storyTime / total;
  const restoration = easeInOut(clamp((progress - 0.22) / 0.6, 0, 1));
  const chaos = 1 - restoration;
  const wordTrack = clamp((storyTime - 4) / 18, 0, 0.999);
  const wordIndex = Math.min(integrityWords.length - 1, Math.floor(wordTrack * integrityWords.length));
  const wordLocal = wordTrack * integrityWords.length - wordIndex;
  const isFinale = storyTime > total - 4.6;
  const activeWord = integrityWords[wordIndex];

  ui.cinematicLabel.textContent = isFinale ? "#BerjumpaDiKertas" : "Misi Anti Korupsi";
  ui.cinematicTitle.textContent = isFinale ? "Bangun Negeri Dengan Integritas." : activeWord.text;
  ui.cinematicText.textContent = isFinale
    ? "Cahaya merah putih menyatukan keberanian, kejujuran, dan tanggung jawab."
    : activeWord.caption;
  ui.cinematicProgress.style.transform = `scaleX(${storyTime / total})`;

  drawEpicOpeningSky(w, h, progress, chaos);
  drawEpicRain(w, h, storyTime, chaos);
  drawEpicCity(w, h, restoration, storyTime);
  drawFloatingMoney(w, h, storyTime, chaos);
  drawRedWhiteBreakthrough(w, h, restoration, progress);
  drawHeroStride(w, h, storyTime, restoration);
  drawEpicCrowd(w, h, storyTime, restoration);
  drawEpicVehicles(w, h, storyTime, restoration);
  drawEpicWord(w, h, activeWord, wordLocal, isFinale, restoration);
  drawCinematicParticles(w, h, storyTime, restoration, chaos);

  if (isFinale) drawOpeningLogo(w, h, clamp((storyTime - (total - 4.6)) / 2.4, 0, 1));

  drawCinematicVignette(w, h, chaos, restoration);

  if (storyTime >= total) {
    buttons.cinematicStart.style.display = "inline-flex";
  } else {
    buttons.cinematicStart.style.display = "none";
  }
}

const integrityWords = [
  { text: "BERANI", effect: "fire", caption: "Nyali untuk menolak suap menyalakan harapan baru." },
  { text: "JUJUR", effect: "gold", caption: "Kejujuran menjadi cahaya yang menembus gelapnya korupsi." },
  { text: "MANDIRI", effect: "rise", caption: "Bangunan kembali berdiri karena warga percaya pada usaha sendiri." },
  { text: "PEDULI", effect: "care", caption: "Masyarakat saling membantu agar tidak ada yang tertinggal." },
  { text: "ADIL", effect: "scale", caption: "Keadilan menimbang kepentingan rakyat di atas kepentingan pribadi." },
  { text: "DISIPLIN", effect: "order", caption: "Kota menjadi tertata saat aturan dijaga bersama." },
  { text: "KERJA KERAS", effect: "work", caption: "Pekerja membangun negeri dengan tenaga dan hati yang bersih." },
  { text: "TANGGUNG JAWAB", effect: "shield", caption: "Setiap amanah dilindungi untuk keselamatan rakyat." },
  { text: "SEDERHANA", effect: "peace", caption: "Kehidupan yang bersih membawa damai, terang, dan kepercayaan." }
];

function drawStoryCloud(x, y, size) {
  storyCtx.beginPath();
  storyCtx.ellipse(x, y, size, size * 0.24, 0, 0, Math.PI * 2);
  storyCtx.fill();
  storyCtx.beginPath();
  storyCtx.arc(x - size * 0.33, y - size * 0.08, size * 0.26, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.04, y - size * 0.18, size * 0.32, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.38, y - size * 0.02, size * 0.22, 0, Math.PI * 2);
  storyCtx.fill();
}

function drawStoryPeople(w, h, beat, eased) {
  const people = [assets.images.villagerMale, assets.images.villagerFemale, assets.images.schoolChild];
  people.forEach((image, index) => {
    if (!image?.complete || !image.naturalWidth) return;
    const size = Math.min(70, w * 0.075);
    const x = w * (0.16 + index * 0.08 + eased * 0.1);
    const y = h * 0.64 + Math.sin(storyTime * 5 + index) * 3;
    storyCtx.drawImage(image, x, y - size, size * 0.86, size);
  });
}

function easeInOut(value) {
  return value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2;
}

function drawEpicOpeningSky(w, h, progress, chaos) {
  const sky = storyCtx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, blendColor("#101827", "#ffd7a1", progress * 0.9));
  sky.addColorStop(0.5, blendColor("#263246", "#e9f8ff", progress));
  sky.addColorStop(1, blendColor("#182334", "#f6ffe8", progress));
  storyCtx.fillStyle = sky;
  storyCtx.fillRect(0, 0, w, h);

  const lightning = Math.max(0, Math.sin(storyTime * 8.5) - 0.78) * chaos;
  if (lightning > 0) {
    storyCtx.globalAlpha = lightning;
    storyCtx.fillStyle = "#ffffff";
    storyCtx.fillRect(0, 0, w, h);
    storyCtx.strokeStyle = "#d9f5ff";
    storyCtx.lineWidth = Math.max(3, w * 0.006);
    storyCtx.beginPath();
    storyCtx.moveTo(w * 0.18, 0);
    storyCtx.lineTo(w * 0.25, h * 0.18);
    storyCtx.lineTo(w * 0.2, h * 0.28);
    storyCtx.lineTo(w * 0.31, h * 0.48);
    storyCtx.stroke();
    storyCtx.globalAlpha = 1;
  }

  storyCtx.globalAlpha = 0.4 + chaos * 0.45;
  storyCtx.fillStyle = "#151b28";
  drawStoryCloud(loopX(w * 0.15 + storyTime * 10, w, 180), h * 0.18, w * 0.12);
  drawStoryCloud(loopX(w * 0.58 + storyTime * 7, w, 180), h * 0.11, w * 0.13);
  drawStoryCloud(loopX(w * 0.82 + storyTime * 5, w, 180), h * 0.23, w * 0.1);
  storyCtx.globalAlpha = 1;
}

function drawEpicRain(w, h, time, chaos) {
  if (chaos <= 0.04) return;
  storyCtx.save();
  storyCtx.globalAlpha = chaos * 0.46;
  storyCtx.strokeStyle = "#cfe9ff";
  storyCtx.lineWidth = 1.3;
  for (let i = 0; i < 70; i += 1) {
    const x = ((i * 83 + time * 390) % (w + 120)) - 80;
    const y = (i * 47 + time * 260) % h;
    storyCtx.beginPath();
    storyCtx.moveTo(x, y);
    storyCtx.lineTo(x - 16, y + 42);
    storyCtx.stroke();
  }
  storyCtx.restore();
}

function drawEpicCity(w, h, restoration, time) {
  const groundY = h * 0.66;
  const camera = Math.sin(time * 0.35) * w * 0.025 + restoration * w * 0.1;
  storyCtx.fillStyle = blendColor("#1a2425", "#3f9d59", restoration);
  storyCtx.fillRect(0, groundY, w, h - groundY);

  storyCtx.fillStyle = blendColor("#1b1d23", "#3a4148", restoration);
  storyCtx.fillRect(0, groundY + h * 0.21, w, h * 0.1);
  storyCtx.strokeStyle = `rgba(255,255,255,${0.2 + restoration * 0.6})`;
  storyCtx.setLineDash([24, 22]);
  storyCtx.lineWidth = 4;
  storyCtx.beginPath();
  storyCtx.moveTo(0, groundY + h * 0.26);
  storyCtx.lineTo(w, groundY + h * 0.26);
  storyCtx.stroke();
  storyCtx.setLineDash([]);

  const buildings = [
    { x: -0.02, width: 0.12, bad: 0.42, good: 0.3, color: "#ffd24d", accent: "#e84d5b", broken: true },
    { x: 0.13, width: 0.15, bad: 0.2, good: 0.38, color: "#dff6ff", accent: "#18a999", broken: true },
    { x: 0.31, width: 0.15, bad: 0.33, good: 0.5, color: "#f7fbff", accent: "#2675ff", broken: false },
    { x: 0.52, width: 0.17, bad: 0.24, good: 0.42, color: "#eef4ff", accent: "#e84d5b", broken: true },
    { x: 0.74, width: 0.13, bad: 0.28, good: 0.5, color: "#d9f0ff", accent: "#2675ff", broken: false },
    { x: 0.88, width: 0.14, bad: 0.36, good: 0.56, color: "#fff1c7", accent: "#18a999", broken: false }
  ];

  buildings.forEach((building, index) => {
    const x = w * building.x - camera * (0.2 + index * 0.03);
    const bw = w * building.width;
    const damagedHeight = h * building.bad;
    const restoredHeight = h * building.good;
    const bh = damagedHeight + (restoredHeight - damagedHeight) * restoration;
    drawEpicBuilding(x, groundY, bw, bh, building, restoration);
  });

  drawBrokenProject(w * 0.5 - camera * 0.2, groundY, w * 0.2, h * 0.22, restoration);
  drawEpicPark(w * 0.63 + restoration * w * 0.04, groundY, w * 0.16, restoration);
  drawIndonesianFlag(w * 0.82 + restoration * w * 0.04, groundY - h * 0.37, h * 0.28, restoration);
}

function drawEpicBuilding(x, groundY, bw, bh, building, restoration) {
  storyCtx.fillStyle = restoration < 0.5 ? "rgba(0,0,0,0.28)" : "rgba(16,32,45,0.18)";
  storyCtx.fillRect(x - bw * 0.08, groundY - 3, bw * 1.16, 9);
  storyCtx.fillStyle = blendColor("#3d414a", building.color, restoration);
  storyCtx.fillRect(x, groundY - bh, bw, bh);
  storyCtx.fillStyle = blendColor("#7c2f36", building.accent, restoration);
  storyCtx.fillRect(x, groundY - bh, bw, Math.max(8, bh * 0.07));

  if (building.broken && restoration < 0.72) {
    storyCtx.fillStyle = "#20242c";
    storyCtx.beginPath();
    storyCtx.moveTo(x, groundY - bh);
    storyCtx.lineTo(x + bw * 0.28, groundY - bh - bw * 0.18 * (1 - restoration));
    storyCtx.lineTo(x + bw * 0.6, groundY - bh);
    storyCtx.closePath();
    storyCtx.fill();
  }

  storyCtx.fillStyle = `rgba(38,117,255,${0.12 + restoration * 0.28})`;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const windowY = groundY - bh + 24 + row * 32;
      if (windowY < groundY - 12) {
        storyCtx.fillRect(x + bw * (0.18 + col * 0.25), windowY, bw * 0.12, 14);
      }
    }
  }
}

function drawBrokenProject(x, groundY, bw, bh, restoration) {
  storyCtx.strokeStyle = blendColor("#6a4b33", "#f5b642", restoration);
  storyCtx.lineWidth = Math.max(3, bw * 0.025);
  storyCtx.beginPath();
  storyCtx.moveTo(x, groundY);
  storyCtx.lineTo(x + bw * 0.08, groundY - bh * (0.55 + restoration * 0.45));
  storyCtx.moveTo(x + bw * 0.32, groundY);
  storyCtx.lineTo(x + bw * 0.28, groundY - bh * (0.45 + restoration * 0.45));
  storyCtx.moveTo(x + bw * 0.04, groundY - bh * 0.45);
  storyCtx.lineTo(x + bw * (0.36 + restoration * 0.36), groundY - bh * (0.68 + restoration * 0.12));
  storyCtx.stroke();
  storyCtx.fillStyle = blendColor("#7d2e38", "#2675ff", restoration);
  storyCtx.fillRect(x + bw * (0.5 + restoration * 0.16), groundY - bh * 0.8, bw * 0.18, bh * 0.06);
}

function drawEpicPark(x, groundY, size, restoration) {
  storyCtx.globalAlpha = restoration;
  storyCtx.fillStyle = "#1cad6f";
  storyCtx.fillRect(x, groundY - size * 0.12, size, size * 0.12);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(x + size * 0.2, groundY - size * 0.19, size * 0.62, size * 0.06);
  drawTree(x + size * 0.25, groundY - size * 0.1, size * 0.42, storyTime);
  drawTree(x + size * 0.78, groundY - size * 0.1, size * 0.36, storyTime + 1);
  storyCtx.globalAlpha = 1;
}

function drawIndonesianFlag(x, y, poleHeight, restoration) {
  storyCtx.globalAlpha = 0.15 + restoration * 0.85;
  storyCtx.strokeStyle = "#10202d";
  storyCtx.lineWidth = 4;
  storyCtx.beginPath();
  storyCtx.moveTo(x, y);
  storyCtx.lineTo(x, y + poleHeight);
  storyCtx.stroke();
  const wave = Math.sin(storyTime * 4) * 5;
  storyCtx.fillStyle = "#e84d5b";
  storyCtx.fillRect(x + 4, y + 8 + wave, poleHeight * 0.42, poleHeight * 0.12);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(x + 4, y + 8 + poleHeight * 0.12 + wave, poleHeight * 0.42, poleHeight * 0.12);
  storyCtx.globalAlpha = 1;
}

function drawFloatingMoney(w, h, time, chaos) {
  if (chaos <= 0.03) return;
  storyCtx.save();
  storyCtx.globalAlpha = chaos * 0.9;
  for (let i = 0; i < 18; i += 1) {
    const x = loopX(w * (0.08 + i * 0.07) + time * (28 + i), w, 80);
    const y = h * (0.2 + ((i * 37 + time * 23) % 42) / 100);
    storyCtx.save();
    storyCtx.translate(x, y);
    storyCtx.rotate(Math.sin(time * 2 + i) * 0.5);
    storyCtx.fillStyle = "#6ed27d";
    storyRoundRect(-15, -7, 30, 14, 3);
    storyCtx.fillStyle = "rgba(16,32,45,0.38)";
    storyCtx.fillRect(-4, -4, 8, 8);
    storyCtx.restore();
  }
  storyCtx.restore();
}

function drawRedWhiteBreakthrough(w, h, restoration, progress) {
  const alpha = clamp((progress - 0.16) / 0.22, 0, 1);
  if (alpha <= 0) return;
  const beam = storyCtx.createLinearGradient(0, h * 0.08, w, h * 0.72);
  beam.addColorStop(0, `rgba(232,77,91,${0.1 + alpha * 0.28})`);
  beam.addColorStop(0.48, `rgba(255,255,255,${0.18 + alpha * 0.32})`);
  beam.addColorStop(1, `rgba(232,77,91,${0.06 + alpha * 0.2})`);
  storyCtx.fillStyle = beam;
  storyCtx.beginPath();
  storyCtx.moveTo(w * 0.08, 0);
  storyCtx.lineTo(w * 0.74, 0);
  storyCtx.lineTo(w, h * 0.62);
  storyCtx.lineTo(w * 0.38, h);
  storyCtx.closePath();
  storyCtx.fill();

  storyCtx.globalAlpha = alpha * restoration;
  storyCtx.fillStyle = "#fff4b8";
  storyCtx.beginPath();
  storyCtx.arc(w * 0.5, h * 0.16, Math.min(w, h) * 0.09, 0, Math.PI * 2);
  storyCtx.fill();
  storyCtx.globalAlpha = 1;
}

function drawHeroStride(w, h, time, restoration) {
  const groundY = h * 0.66;
  const x = w * (0.14 + clamp((storyTime - 2.2) / 10, 0, 1) * 0.28);
  const y = groundY + Math.sin(time * 6) * 3;
  const size = Math.min(w, h) * 0.13;
  storyCtx.save();
  storyCtx.shadowColor = `rgba(255,255,255,${0.35 + restoration * 0.35})`;
  storyCtx.shadowBlur = 18 + restoration * 28;
  drawCartoonPerson(x, y, size, "#2675ff", "#e84d5b", true);
  storyCtx.restore();
}

function drawEpicCrowd(w, h, time, restoration) {
  const groundY = h * 0.66;
  const crowd = [
    { x: 0.2, color: "#fff4d8", hat: "#18a999" },
    { x: 0.46, color: "#f5b642", hat: "#2675ff" },
    { x: 0.58, color: "#ffffff", hat: "#e84d5b" },
    { x: 0.71, color: "#18a999", hat: "#f5b642" }
  ];
  crowd.forEach((person, index) => {
    const x = w * person.x + Math.sin(time + index) * w * 0.012;
    const y = groundY - 6 + Math.sin(time * 4 + index) * 2;
    const alpha = index === 0 ? 0.35 + restoration * 0.65 : restoration;
    storyCtx.globalAlpha = alpha;
    drawCartoonPerson(x, y, Math.min(w, h) * 0.056, person.color, person.hat, index > 0);
    storyCtx.globalAlpha = 1;
  });
}

function drawEpicVehicles(w, h, time, restoration) {
  const roadY = h * 0.66 + h * 0.25;
  drawTruck(loopX(w * 0.1 + time * (36 + restoration * 42), w, 180), roadY, w * 0.13, "#e84d5b", "AMAN");
  storyCtx.globalAlpha = restoration;
  drawTruck(loopX(w * 0.6 + time * 46, w, 180), roadY + h * 0.035, w * 0.12, "#2675ff", "BAJA");
  storyCtx.globalAlpha = 1;
}

function drawEpicWord(w, h, word, local, isFinale, restoration) {
  if (isFinale || storyTime < 4) return;
  const alpha = Math.min(1, local * 3, (1 - local) * 2.4);
  const pulse = 1 + Math.sin(local * Math.PI) * 0.08;
  const y = h * 0.24 - (1 - alpha) * 26;
  storyCtx.save();
  storyCtx.globalAlpha = alpha;
  storyCtx.textAlign = "center";
  storyCtx.textBaseline = "middle";
  storyCtx.font = `950 ${clamp(w * 0.075 * pulse, 34, 78)}px Inter, system-ui`;
  storyCtx.shadowBlur = 24;
  storyCtx.shadowColor = word.effect === "gold" ? "#ffd95a" : word.effect === "fire" ? "#ff5b2d" : "#ffffff";
  storyCtx.fillStyle = word.effect === "gold" ? "#ffe27a" : word.effect === "fire" ? "#ff6b3d" : "#ffffff";
  storyCtx.fillText(word.text, w * 0.5, y, w * 0.78);
  storyCtx.shadowBlur = 0;
  storyCtx.strokeStyle = `rgba(232,77,91,${0.45 + restoration * 0.25})`;
  storyCtx.lineWidth = 5;
  storyCtx.beginPath();
  storyCtx.moveTo(w * 0.2, y + h * 0.075);
  storyCtx.lineTo(w * 0.5, y + h * 0.075);
  storyCtx.stroke();
  storyCtx.strokeStyle = "rgba(255,255,255,0.82)";
  storyCtx.beginPath();
  storyCtx.moveTo(w * 0.5, y + h * 0.075);
  storyCtx.lineTo(w * 0.8, y + h * 0.075);
  storyCtx.stroke();

  if (word.effect === "scale") drawJusticeScale(w * 0.5, y + h * 0.17, Math.min(w, h) * 0.12, alpha);
  if (word.effect === "shield") drawShield(w * 0.5, y + h * 0.17, Math.min(w, h) * 0.11, alpha);
  storyCtx.restore();
}

function drawJusticeScale(x, y, size, alpha) {
  storyCtx.globalAlpha = alpha * 0.9;
  storyCtx.strokeStyle = "#ffe27a";
  storyCtx.lineWidth = 3;
  storyCtx.beginPath();
  storyCtx.moveTo(x, y - size * 0.5);
  storyCtx.lineTo(x, y + size * 0.35);
  storyCtx.moveTo(x - size * 0.6, y - size * 0.35);
  storyCtx.lineTo(x + size * 0.6, y - size * 0.35);
  storyCtx.moveTo(x - size * 0.42, y - size * 0.35);
  storyCtx.lineTo(x - size * 0.55, y);
  storyCtx.moveTo(x + size * 0.42, y - size * 0.35);
  storyCtx.lineTo(x + size * 0.55, y);
  storyCtx.stroke();
  storyCtx.globalAlpha = 1;
}

function drawShield(x, y, size, alpha) {
  storyCtx.globalAlpha = alpha * 0.9;
  storyCtx.fillStyle = "rgba(38,117,255,0.72)";
  storyCtx.beginPath();
  storyCtx.moveTo(x, y - size * 0.55);
  storyCtx.lineTo(x + size * 0.48, y - size * 0.28);
  storyCtx.lineTo(x + size * 0.36, y + size * 0.34);
  storyCtx.lineTo(x, y + size * 0.58);
  storyCtx.lineTo(x - size * 0.36, y + size * 0.34);
  storyCtx.lineTo(x - size * 0.48, y - size * 0.28);
  storyCtx.closePath();
  storyCtx.fill();
  storyCtx.globalAlpha = 1;
}

function drawCinematicParticles(w, h, time, restoration, chaos) {
  for (let i = 0; i < 50; i += 1) {
    const x = (i * 97 + time * (20 + restoration * 36)) % w;
    const y = (i * 53 + time * (12 + chaos * 58)) % h;
    const glow = i % 3 === 0 ? "#e84d5b" : i % 3 === 1 ? "#ffffff" : "#f5b642";
    storyCtx.globalAlpha = 0.15 + restoration * 0.35 + chaos * 0.1;
    storyCtx.fillStyle = glow;
    storyCtx.beginPath();
    storyCtx.arc(x, y, 1.4 + (i % 4), 0, Math.PI * 2);
    storyCtx.fill();
  }
  storyCtx.globalAlpha = 1;
}

function drawCinematicVignette(w, h, chaos, restoration) {
  const gradient = storyCtx.createRadialGradient(w * 0.5, h * 0.45, h * 0.18, w * 0.5, h * 0.45, h * 0.78);
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(1, `rgba(0,0,0,${0.38 + chaos * 0.26 - restoration * 0.08})`);
  storyCtx.fillStyle = gradient;
  storyCtx.fillRect(0, 0, w, h);
}

function drawOpeningSun(w, h, progress) {
  const x = w * (0.12 + progress * 0.18);
  const y = h * (0.2 - progress * 0.04);
  const radius = Math.min(w, h) * 0.075;
  storyCtx.fillStyle = "rgba(255, 222, 93, 0.34)";
  storyCtx.beginPath();
  storyCtx.arc(x, y, radius * 1.9, 0, Math.PI * 2);
  storyCtx.fill();
  storyCtx.fillStyle = "#ffd950";
  storyCtx.beginPath();
  storyCtx.arc(x, y, radius, 0, Math.PI * 2);
  storyCtx.fill();
}

function drawOpeningClouds(w, h, time) {
  storyCtx.globalAlpha = 0.82;
  storyCtx.fillStyle = "#ffffff";
  drawStoryCloud(loopX(w * 0.1 + time * 18, w, 160), h * 0.18, w * 0.09);
  drawStoryCloud(loopX(w * 0.62 + time * 12, w, 180), h * 0.12, w * 0.11);
  drawStoryCloud(loopX(w * 0.36 + time * 9, w, 150), h * 0.27, w * 0.075);
  storyCtx.globalAlpha = 1;
}

function drawOpeningBirds(w, h, time) {
  storyCtx.strokeStyle = "rgba(16, 32, 45, 0.55)";
  storyCtx.lineWidth = Math.max(2, w * 0.003);
  for (let i = 0; i < 6; i += 1) {
    const x = loopX(w * (0.08 + i * 0.14) + time * (42 + i * 8), w, 80);
    const y = h * (0.2 + Math.sin(time * 1.4 + i) * 0.035 + i * 0.015);
    const flap = Math.sin(time * 8 + i) * 5;
    storyCtx.beginPath();
    storyCtx.moveTo(x - 12, y);
    storyCtx.quadraticCurveTo(x - 5, y - 8 - flap, x, y);
    storyCtx.quadraticCurveTo(x + 7, y - 8 + flap, x + 14, y);
    storyCtx.stroke();
  }
}

function drawOpeningWorld(w, h, progress, time) {
  const groundY = h * 0.66;
  const camera = progress * w * 0.5;
  storyCtx.fillStyle = blendColor("#78bf6a", "#50a866", progress);
  storyCtx.fillRect(0, groundY, w, h - groundY);
  storyCtx.fillStyle = "#4c89d8";
  storyCtx.fillRect(-camera * 0.1, groundY + h * 0.18, w * 0.5, h * 0.06);
  storyCtx.fillStyle = "#6c5d4b";
  storyCtx.fillRect(0, groundY + h * 0.19, w, h * 0.045);
  storyCtx.fillStyle = "#3d4650";
  storyCtx.fillRect(0, groundY + h * 0.2, w, h * 0.085);
  storyCtx.strokeStyle = "rgba(255,255,255,0.75)";
  storyCtx.setLineDash([22, 22]);
  storyCtx.lineWidth = 4;
  storyCtx.beginPath();
  storyCtx.moveTo(0, groundY + h * 0.242);
  storyCtx.lineTo(w, groundY + h * 0.242);
  storyCtx.stroke();
  storyCtx.setLineDash([]);

  drawVillageHouse(w * 0.08 - camera * 0.25, groundY, w * 0.13, "#ffcf4d", "#e84d5b");
  drawVillageHouse(w * 0.24 - camera * 0.2, groundY + 8, w * 0.12, "#18a999", "#ffffff");
  drawProjectBuilding(w * 0.42 - camera * 0.08, groundY, w * 0.16, h * 0.23, "#fffbef", "#2675ff", progress);
  drawProjectBuilding(w * 0.6 + camera * 0.03, groundY, w * 0.18, h * 0.3, "#f8faff", "#e84d5b", progress);
  drawCityTower(w * 0.78 + camera * 0.08, groundY, w * 0.11, h * 0.38, "#d7f0ff", "#2675ff", progress);
  drawCityTower(w * 0.9 + camera * 0.1, groundY, w * 0.12, h * 0.46, "#fff1cc", "#18a999", progress);

  drawTree(w * 0.16 - camera * 0.14, groundY, w * 0.075, time);
  drawTree(w * 0.52 + camera * 0.02, groundY, w * 0.065, time + 1);
  drawPark(w * 0.69 + camera * 0.04, groundY, w * 0.13);
}

function drawVillageHouse(x, groundY, size, wall, roof) {
  storyCtx.fillStyle = "rgba(16,32,45,0.18)";
  storyCtx.fillRect(x - size * 0.12, groundY - size * 0.02, size * 1.15, size * 0.08);
  storyCtx.fillStyle = wall;
  storyCtx.fillRect(x, groundY - size * 0.58, size, size * 0.58);
  storyCtx.fillStyle = roof;
  storyCtx.beginPath();
  storyCtx.moveTo(x - size * 0.08, groundY - size * 0.58);
  storyCtx.lineTo(x + size * 0.5, groundY - size * 0.96);
  storyCtx.lineTo(x + size * 1.08, groundY - size * 0.58);
  storyCtx.closePath();
  storyCtx.fill();
  storyCtx.fillStyle = "#10202d";
  storyCtx.fillRect(x + size * 0.4, groundY - size * 0.3, size * 0.2, size * 0.3);
}

function drawProjectBuilding(x, groundY, bw, bh, wall, accent, progress) {
  const visibleHeight = bh * (0.45 + progress * 0.55);
  storyCtx.fillStyle = "rgba(16,32,45,0.18)";
  storyCtx.fillRect(x - bw * 0.08, groundY - 4, bw * 1.16, 10);
  storyCtx.fillStyle = wall;
  storyCtx.fillRect(x, groundY - visibleHeight, bw, visibleHeight);
  storyCtx.fillStyle = accent;
  storyCtx.fillRect(x, groundY - visibleHeight, bw, 9);
  storyCtx.fillStyle = "rgba(38,117,255,0.22)";
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      storyCtx.fillRect(x + bw * (0.17 + col * 0.26), groundY - visibleHeight + 24 + row * 34, bw * 0.12, 16);
    }
  }
}

function drawCityTower(x, groundY, bw, bh, wall, accent, progress) {
  const lift = easeInOut(progress) * bh;
  storyCtx.fillStyle = wall;
  storyCtx.fillRect(x, groundY - lift, bw, lift);
  storyCtx.fillStyle = accent;
  storyCtx.fillRect(x, groundY - lift, bw, 10);
  storyCtx.fillStyle = "rgba(16,32,45,0.16)";
  for (let y = groundY - lift + 24; y < groundY - 16; y += 32) {
    storyCtx.fillRect(x + bw * 0.18, y, bw * 0.22, 13);
    storyCtx.fillRect(x + bw * 0.6, y, bw * 0.22, 13);
  }
}

function drawTree(x, groundY, size, time) {
  const sway = Math.sin(time * 1.6) * size * 0.04;
  storyCtx.fillStyle = "#8b5a36";
  storyCtx.fillRect(x - size * 0.08, groundY - size * 0.52, size * 0.16, size * 0.52);
  storyCtx.fillStyle = "#1cad6f";
  storyCtx.beginPath();
  storyCtx.arc(x + sway, groundY - size * 0.62, size * 0.28, 0, Math.PI * 2);
  storyCtx.arc(x - size * 0.2 + sway, groundY - size * 0.48, size * 0.24, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.2 + sway, groundY - size * 0.48, size * 0.24, 0, Math.PI * 2);
  storyCtx.fill();
}

function drawPark(x, groundY, size) {
  storyCtx.fillStyle = "#1cad6f";
  storyCtx.fillRect(x, groundY - size * 0.18, size, size * 0.18);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(x + size * 0.18, groundY - size * 0.26, size * 0.64, size * 0.08);
  storyCtx.fillStyle = "#e84d5b";
  storyCtx.beginPath();
  storyCtx.arc(x + size * 0.2, groundY - size * 0.32, size * 0.09, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.48, groundY - size * 0.34, size * 0.08, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.76, groundY - size * 0.31, size * 0.09, 0, Math.PI * 2);
  storyCtx.fill();
}

function drawOpeningPeople(w, h, time, progress) {
  const groundY = h * 0.66;
  const workers = [
    { x: 0.32, color: "#f5b642", hat: "#e84d5b" },
    { x: 0.39, color: "#2675ff", hat: "#f5b642" },
    { x: 0.55, color: "#18a999", hat: "#ffffff" },
    { x: 0.68, color: "#e84d5b", hat: "#f5b642" }
  ];
  workers.forEach((worker, index) => {
    const bob = Math.sin(time * 5 + index) * 3;
    const x = w * worker.x + Math.sin(time + index) * w * 0.012;
    const y = groundY - 10 + bob;
    const scale = Math.min(w, h) * 0.0011;
    drawCartoonPerson(x, y, 46 * scale, worker.color, worker.hat, true);
  });

  const citizens = [
    { x: loopX(w * 0.12 + time * 18, w, 80), color: "#ffffff", hat: "#18a999" },
    { x: loopX(w * 0.72 + time * 12, w, 80), color: "#ffcf4d", hat: "#2675ff" },
    { x: loopX(w * 0.86 - time * 10, w, 80), color: "#f8faff", hat: "#e84d5b" }
  ];
  citizens.forEach((person, index) => {
    drawCartoonPerson(person.x, groundY + h * 0.17 + Math.sin(time * 4 + index) * 2, Math.min(w, h) * 0.048, person.color, person.hat, false);
  });
}

function drawCartoonPerson(x, feetY, size, shirt, hat, isWorker) {
  storyCtx.strokeStyle = "#10202d";
  storyCtx.lineWidth = Math.max(2, size * 0.06);
  storyCtx.lineCap = "round";
  storyCtx.fillStyle = shirt;
  storyCtx.fillRect(x - size * 0.18, feetY - size * 0.72, size * 0.36, size * 0.42);
  storyCtx.fillStyle = "#ffd5a8";
  storyCtx.beginPath();
  storyCtx.arc(x, feetY - size * 0.9, size * 0.17, 0, Math.PI * 2);
  storyCtx.fill();
  storyCtx.fillStyle = hat;
  storyCtx.fillRect(x - size * 0.22, feetY - size * 1.08, size * 0.44, size * 0.1);
  if (isWorker) storyCtx.fillRect(x - size * 0.16, feetY - size * 1.15, size * 0.32, size * 0.1);
  storyCtx.beginPath();
  storyCtx.moveTo(x - size * 0.11, feetY - size * 0.3);
  storyCtx.lineTo(x - size * 0.19, feetY);
  storyCtx.moveTo(x + size * 0.11, feetY - size * 0.3);
  storyCtx.lineTo(x + size * 0.21, feetY);
  storyCtx.moveTo(x - size * 0.2, feetY - size * 0.58);
  storyCtx.lineTo(x - size * 0.38, feetY - size * 0.44);
  storyCtx.moveTo(x + size * 0.2, feetY - size * 0.58);
  storyCtx.lineTo(x + size * 0.39, feetY - size * 0.76);
  storyCtx.stroke();
  storyCtx.strokeStyle = "#542a1f";
  storyCtx.lineWidth = Math.max(1.2, size * 0.035);
  storyCtx.beginPath();
  storyCtx.arc(x, feetY - size * 0.88, size * 0.09, 0.1, Math.PI - 0.1);
  storyCtx.stroke();
}

function drawOpeningVehicles(w, h, time, progress) {
  const roadY = h * 0.66 + h * 0.24;
  drawTruck(loopX(w * 0.04 + time * 65, w, 180), roadY, w * 0.13, "#e84d5b", "SEMEN");
  drawTruck(loopX(w * 0.64 + time * 45, w, 180), roadY + h * 0.035, w * 0.12, "#2675ff", "BAJA");
}

function drawTruck(x, y, size, color, label) {
  storyCtx.fillStyle = "rgba(16,32,45,0.18)";
  storyCtx.fillRect(x - size * 0.08, y + size * 0.2, size * 1.05, size * 0.11);
  storyCtx.fillStyle = color;
  storyCtx.fillRect(x, y - size * 0.18, size * 0.64, size * 0.34);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(x + size * 0.64, y - size * 0.1, size * 0.28, size * 0.26);
  storyCtx.fillStyle = "#10202d";
  storyCtx.font = `900 ${Math.max(9, size * 0.11)}px Inter, system-ui`;
  storyCtx.textAlign = "center";
  storyCtx.textBaseline = "middle";
  storyCtx.fillText(label, x + size * 0.32, y, size * 0.54);
  storyCtx.fillStyle = "#10202d";
  storyCtx.beginPath();
  storyCtx.arc(x + size * 0.2, y + size * 0.2, size * 0.09, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.74, y + size * 0.2, size * 0.09, 0, Math.PI * 2);
  storyCtx.fill();
  storyCtx.fillStyle = "#f5b642";
  storyCtx.beginPath();
  storyCtx.arc(x + size * 0.2, y + size * 0.2, size * 0.04, 0, Math.PI * 2);
  storyCtx.arc(x + size * 0.74, y + size * 0.2, size * 0.04, 0, Math.PI * 2);
  storyCtx.fill();
}

function drawOpeningCranes(w, h, time, progress) {
  const groundY = h * 0.66;
  const x = w * 0.58;
  const top = groundY - h * 0.42;
  storyCtx.strokeStyle = "#f5b642";
  storyCtx.lineWidth = Math.max(4, w * 0.006);
  storyCtx.beginPath();
  storyCtx.moveTo(x, groundY);
  storyCtx.lineTo(x, top);
  storyCtx.lineTo(x + w * 0.25, top + Math.sin(time) * 8);
  storyCtx.moveTo(x, top);
  storyCtx.lineTo(x - w * 0.1, top + h * 0.06);
  storyCtx.stroke();
  const hookX = x + w * (0.12 + Math.sin(time * 0.7) * 0.08);
  storyCtx.strokeStyle = "#10202d";
  storyCtx.lineWidth = 3;
  storyCtx.beginPath();
  storyCtx.moveTo(hookX, top + 4);
  storyCtx.lineTo(hookX, top + h * 0.18);
  storyCtx.stroke();
  storyCtx.fillStyle = "#2675ff";
  storyCtx.fillRect(hookX - w * 0.025, top + h * 0.18, w * 0.05, h * 0.022);
}

function drawOpeningWord(w, h, word, local, isFinale) {
  if (isFinale) return;
  const alpha = Math.min(1, local * 3, (1 - local) * 3);
  const y = h * 0.25 - (1 - alpha) * 18;
  storyCtx.save();
  storyCtx.globalAlpha = alpha;
  storyCtx.fillStyle = "rgba(255,255,255,0.86)";
  storyRoundRect(w * 0.5 - w * 0.21, y - h * 0.06, w * 0.42, h * 0.12, 14);
  storyCtx.fillStyle = word === "Jujur" || word === "Berani" ? "#e84d5b" : "#10202d";
  storyCtx.font = `950 ${clamp(w * 0.062, 32, 62)}px Inter, system-ui`;
  storyCtx.textAlign = "center";
  storyCtx.textBaseline = "middle";
  storyCtx.fillText(word, w * 0.5, y, w * 0.38);
  storyCtx.fillStyle = "#e84d5b";
  storyCtx.fillRect(w * 0.5 - w * 0.2, y + h * 0.064, w * 0.2, 7);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(w * 0.5, y + h * 0.064, w * 0.2, 7);
  storyCtx.restore();
}

function drawOpeningLogo(w, h, alpha) {
  storyCtx.save();
  storyCtx.globalAlpha = easeInOut(alpha);
  const cx = w * 0.5;
  const cy = h * 0.22;
  const markW = w * 0.22;
  const markH = h * 0.14;
  storyCtx.fillStyle = "rgba(255,255,255,0.9)";
  storyRoundRect(cx - markW * 0.5, cy - markH * 0.5, markW, markH, 16);
  storyCtx.fillStyle = "#e84d5b";
  storyCtx.fillRect(cx - markW * 0.39, cy - markH * 0.26, markW * 0.78, markH * 0.25);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.fillRect(cx - markW * 0.39, cy, markW * 0.78, markH * 0.25);
  storyCtx.fillStyle = "#10202d";
  storyCtx.font = `950 ${clamp(w * 0.035, 24, 42)}px Inter, system-ui`;
  storyCtx.textAlign = "center";
  storyCtx.textBaseline = "middle";
  storyCtx.fillText("Jembatan Aman", cx, cy + markH * 0.62, markW * 1.5);
  storyCtx.fillStyle = "#ffffff";
  storyCtx.font = `900 ${clamp(w * 0.021, 15, 24)}px Inter, system-ui`;
  storyCtx.fillText("#BerjumpaDiKertas", cx, cy + markH * 1.05, markW * 1.8);
  storyCtx.restore();
}

function storyRoundRect(x, y, w, h, r) {
  storyCtx.beginPath();
  storyCtx.roundRect(x, y, w, h, r);
  storyCtx.fill();
}

function loopX(x, w, pad) {
  return ((x + pad) % (w + pad * 2)) - pad;
}

function blendColor(a, b, amount) {
  const first = hexToRgb(a);
  const second = hexToRgb(b);
  const mix = clamp(amount, 0, 1);
  const r = Math.round(first.r + (second.r - first.r) * mix);
  const g = Math.round(first.g + (second.g - first.g) * mix);
  const blue = Math.round(first.b + (second.b - first.b) * mix);
  return `rgb(${r}, ${g}, ${blue})`;
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

function drawSky() {
  const level = levels[game.levelIndex];
  const theme = level.theme;
  const map = assets.images[level.background] || assets.images.background;
  if (map.complete && map.naturalWidth) {
    ctx.drawImage(map, 0, 0, width, height);
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = theme.sky[0];
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
  } else {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, theme.sky[0]);
    gradient.addColorStop(0.46, theme.sky[1]);
    gradient.addColorStop(1, theme.sky[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  for (const cloud of game.clouds) {
    ctx.globalAlpha = cloud.alpha;
    ctx.fillStyle = "#ffffff";
    pill(cloud.x, cloud.y, cloud.size, cloud.size * 0.34, cloud.size * 0.18);
    circle(cloud.x + cloud.size * 0.22, cloud.y - cloud.size * 0.08, cloud.size * 0.2);
    circle(cloud.x + cloud.size * 0.46, cloud.y, cloud.size * 0.16);
    ctx.globalAlpha = 1;
  }
}

function drawRiver() {
  const theme = levels[game.levelIndex].theme;
  const riverTop = height * 0.45;
  const riverGradient = ctx.createLinearGradient(0, riverTop, 0, height);
  riverGradient.addColorStop(0, theme.river[0]);
  riverGradient.addColorStop(1, theme.river[1]);
  ctx.fillStyle = riverGradient;
  ctx.beginPath();
  ctx.moveTo(0, riverTop);
  ctx.bezierCurveTo(width * 0.24, riverTop + 40, width * 0.6, riverTop - 30, width, riverTop + 28);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i += 1) {
    const y = riverTop + 32 + i * 36 + Math.sin(performance.now() * 0.001 + i) * 8;
    ctx.beginPath();
    ctx.moveTo(-40, y);
    ctx.bezierCurveTo(width * 0.25, y - 18, width * 0.55, y + 18, width + 40, y - 5);
    ctx.stroke();
  }
}

function drawVillage() {
  const theme = levels[game.levelIndex].theme;
  const groundY = bridgeY() + 48;
  ctx.fillStyle = theme.ground;
  ctx.fillRect(0, groundY, width, height - groundY);
  ctx.fillStyle = theme.bank;
  ctx.fillRect(0, groundY, bridgeLeft() - 28, 22);
  ctx.fillRect(bridgeRight() + 28, groundY, width - bridgeRight(), 22);

  drawLandHouses(groundY, theme);
}

function drawHouse(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y + 24, 70, 46);
  ctx.fillStyle = "#9c4f36";
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 28);
  ctx.lineTo(x + 35, y);
  ctx.lineTo(x + 78, y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillRect(x + 12, y + 38, 14, 14);
  ctx.fillRect(x + 44, y + 38, 14, 14);
}

function drawHouseAsset(key, x, y, w, h, fallbackColor) {
  const image = assets.images[key];
  if (image?.complete && image.naturalWidth) {
    ctx.drawImage(image, x, y, w, h);
    return;
  }
  drawHouse(x + w * 0.12, y + h * 0.22, fallbackColor);
}

function drawLandHouses(groundY, theme) {
  const leftLimit = bridgeLeft() - 44;
  const rightStart = bridgeRight() + 44;
  const baseline = groundY + 4;
  const leftHouses = [
    { key: "houseYellow", x: 34, w: 126, h: 99, color: theme.houses[0] },
    { key: "houseBlueStilt", x: 178, w: 118, h: 101, color: theme.houses[1] },
    { key: "houseRed", x: 314, w: 106, h: 85, color: theme.houses[2] }
  ];
  const rightHouses = [
    { key: "houseYellow", offset: 34, w: 118, h: 93, color: theme.houses[0] },
    { key: "houseRed", offset: 176, w: 112, h: 90, color: theme.houses[2] },
    { key: "houseTeal", offset: 316, w: 132, h: 101, color: theme.houses[1] },
    { key: "houseBlueStilt", offset: 474, w: 112, h: 96, color: theme.houses[1] }
  ];

  for (const house of leftHouses) {
    if (house.x + house.w <= leftLimit) {
      drawHouseAsset(house.key, house.x, baseline - house.h, house.w, house.h, house.color);
    }
  }

  for (const house of rightHouses) {
    const x = rightStart + house.offset;
    if (x + house.w <= width - 16) {
      drawHouseAsset(house.key, x, baseline - house.h, house.w, house.h, house.color);
    }
  }
}

function drawBridge() {
  const left = bridgeLeft();
  const right = bridgeRight();
  const y = bridgeY();
  const level = levels[game.levelIndex];
  const progress = game.progress / 100;
  const builtRight = left + bridgeWidth() * progress;
  const levelTint = level.theme.bridge;
  const projectImage = getProjectImage(level.project);
  const projectBox = getProjectBox(level.project, left, y);

  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(62, 39, 25, 0.24)";
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(left - 18, y + 28);
  ctx.lineTo(right + 18, y + 28);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.52)";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(left, y);
  ctx.quadraticCurveTo(width * 0.5, y - 28, right, y);
  ctx.stroke();

  if (projectImage?.complete && projectImage.naturalWidth) {
    ctx.save();
    ctx.beginPath();
    if (isBuildingProject(level.project)) {
      const builtHeight = projectBox.h * progress;
      ctx.rect(projectBox.x, projectBox.y + projectBox.h - builtHeight, projectBox.w, builtHeight);
    } else {
      ctx.rect(projectBox.x, projectBox.y, projectBox.w * progress, projectBox.h);
    }
    ctx.clip();
    ctx.globalAlpha = game.integrity > 40 ? 1 : 0.78;
    ctx.drawImage(projectImage, projectBox.x, projectBox.y, projectBox.w, projectBox.h);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  ctx.strokeStyle = "rgba(232,77,91,0.8)";
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 7]);
  ctx.beginPath();
  ctx.moveTo(builtRight, y - 42);
  ctx.lineTo(builtRight, y + 44);
  ctx.stroke();
  ctx.setLineDash([]);

  if (!projectImage?.complete || !projectImage.naturalWidth) {
    ctx.strokeStyle = game.integrity > 40 ? levelTint : "#7d3d37";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.quadraticCurveTo(width * 0.5, y - 28, builtRight, y - Math.sin(progress * Math.PI) * 28);
    ctx.stroke();

    ctx.strokeStyle = "#58351f";
    ctx.lineWidth = 5;
    for (let x = left + 18; x < builtRight; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x, y + 16);
      ctx.stroke();
    }
  }

  ctx.fillStyle = "rgba(16,32,45,0.72)";
  pill(width * 0.5 - 72, y - 86, 144, 34, 17);
  ctx.fillStyle = "#fff";
  ctx.font = "900 15px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${level.projectLabel} ${Math.round(game.progress)}%`, width * 0.5, y - 69, 132);
}

function isBuildingProject(project) {
  return project === "house" || project === "school" || project === "clinic";
}

function getProjectImage(project) {
  const projectImages = {
    bridge: assets.images.bridge,
    house: assets.images.projectHouse,
    road: assets.images.projectRoad,
    drainage: assets.images.projectDrainage,
    school: assets.images.projectSchool,
    clinic: assets.images.projectClinic
  };
  return projectImages[project] || assets.images.bridge;
}

function getProjectBox(project, left, y) {
  const base = {
    bridge: { x: left - 58, y: y - 82, w: bridgeWidth() + 116, h: 132 },
    house: { x: left - 56, y: y - 118, w: bridgeWidth() + 112, h: 142 },
    road: { x: left - 68, y: y - 74, w: bridgeWidth() + 136, h: 120 },
    drainage: { x: left - 66, y: y - 78, w: bridgeWidth() + 132, h: 124 },
    school: { x: left - 56, y: y - 118, w: bridgeWidth() + 112, h: 142 },
    clinic: { x: left - 56, y: y - 118, w: bridgeWidth() + 112, h: 142 }
  };
  return base[project] || base.bridge;
}

function drawVillagers() {
  for (const person of game.villagers) {
    const bob = Math.sin(person.bob) * 2;
    if (person.cheering) {
      if (drawVillagerImage(person, 0.62, bob)) {
        ctx.strokeStyle = "#10202d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(person.x - 5, person.y - 30);
        ctx.lineTo(person.x - 17, person.y - 44 - bob);
        ctx.moveTo(person.x + 5, person.y - 30);
        ctx.lineTo(person.x + 17, person.y - 44 + bob);
        ctx.stroke();
      } else {
        ctx.fillStyle = "rgba(16,32,45,0.14)";
        pill(person.x - 13, person.y + 8, 26, 8, 4);
        ctx.strokeStyle = "#10202d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(person.x - 5, person.y - 6);
        ctx.lineTo(person.x - 16, person.y - 20 - bob);
        ctx.moveTo(person.x + 5, person.y - 6);
        ctx.lineTo(person.x + 16, person.y - 20 + bob);
        ctx.stroke();
        ctx.fillStyle = "#10202d";
        circle(person.x, person.y - 17 + bob, 6);
        ctx.fillStyle = "#f5b642";
        pill(person.x - 6, person.y - 12 + bob, 12, 19, 7);
      }
      continue;
    }

    if (person.lead) {
      ctx.fillStyle = "rgba(16,32,45,0.68)";
      pill(person.x - 48, person.y - 58, 96, 25, 13);
      ctx.fillStyle = "#fff";
      ctx.font = "800 12px Inter, system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Warga lewat", person.x, person.y - 45);
    }
    if (drawVillagerImage(person, 0.58, bob)) {
      if (person.speed > 0) {
        ctx.strokeStyle = "rgba(16,32,45,0.75)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(person.x - 11, person.y - 1 + bob);
        ctx.lineTo(person.x - 18, person.y + 7 - bob);
        ctx.moveTo(person.x + 11, person.y - 1 - bob);
        ctx.lineTo(person.x + 18, person.y + 7 + bob);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = "#10202d";
      circle(person.x, person.y - 17 + bob, 6);
      ctx.fillStyle = "#18a999";
      pill(person.x - 6, person.y - 12 + bob, 12, 19, 7);
    }
  }

  if (game.celebration.active) {
    const alpha = Math.min(1, game.celebration.timer * 1.8);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(16,32,45,0.74)";
    pill(width / 2 - 92, bridgeY() - 136, 184, 44, 22);
    ctx.fillStyle = "#fff";
    ctx.font = "950 22px Inter, system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("HORE!", width / 2, bridgeY() - 114);
    ctx.globalAlpha = 1;
  }
}

function drawVillagerImage(person, scale, bob) {
  const image = getVillagerImage(person);
  if (!image?.complete || !image.naturalWidth) return false;
  const drawWidth = 96 * scale;
  const drawHeight = 112 * scale;
  ctx.drawImage(
    image,
    person.x - drawWidth * 0.5,
    person.y - drawHeight + 13 + bob,
    drawWidth,
    drawHeight
  );
  return true;
}

function getVillagerImage(person) {
  if (person.role === "schoolChild") return assets.images.schoolChild;
  if (person.role === "healthWorker") return assets.images.healthWorker;
  if (person.role === "marketCitizen") return assets.images.marketCitizen;
  return person.variant === 1 ? assets.images.villagerFemale : assets.images.villagerMale;
}

function drawVillagerSprite(image, person, frame, scale, bob) {
  const drawWidth = 96 * scale;
  const drawHeight = 112 * scale;
  const sourceY = (person.variant || 0) * 112;
  ctx.drawImage(
    image,
    frame * 96,
    sourceY,
    96,
    112,
    person.x - drawWidth * 0.5,
    person.y - drawHeight + 13 + bob,
    drawWidth,
    drawHeight
  );
}

function drawItems() {
  for (const item of game.items) {
    const config = itemTypes[item.type];
    const image = assets.images[config.image];
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.spin * 0.15);
    if (image?.complete && image.naturalWidth) {
      const drawSize = item.size * 2.08;
      ctx.drawImage(image, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
    } else {
      ctx.fillStyle = "rgba(16,32,45,0.16)";
      circle(3, 5, item.size * 0.56);
      ctx.fillStyle = config.color;
      drawItemIcon(config.icon, item.size);
    }
    ctx.restore();
  }
}

function drawItemIcon(icon, size) {
  if (icon === "coin" || icon === "bag") {
    circle(0, 0, size * 0.5);
    ctx.fillStyle = "#fff";
    pill(-size * 0.22, -size * 0.22, size * 0.44, size * 0.5, 5);
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    pill(-size * 0.34, -size * 0.05, size * 0.68, size * 0.16, 3);
    return;
  }

  if (icon === "envelope") {
    pill(-size * 0.55, -size * 0.38, size * 1.1, size * 0.76, 6);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-size * 0.48, -size * 0.26);
    ctx.lineTo(0, 3);
    ctx.lineTo(size * 0.48, -size * 0.26);
    ctx.stroke();
    return;
  }

  if (icon === "crack") {
    pill(-size * 0.52, -size * 0.32, size * 1.04, size * 0.64, 6);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-6, -10);
    ctx.lineTo(1, -2);
    ctx.lineTo(-4, 3);
    ctx.lineTo(8, 11);
    ctx.stroke();
    return;
  }

  pill(-size * 0.58, -size * 0.25, size * 1.16, size * 0.5, 6);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  pill(-size * 0.4, -size * 0.09, size * 0.8, size * 0.18, 3);
}

function drawPlayer() {
  const p = game.player;
  const moving = input.left || input.right;
  const wheelBob = moving ? Math.sin(performance.now() / 90) * 2 : 0;
  const cabinBob = moving ? Math.sin(performance.now() / 130) * 1.4 : 0;

  ctx.fillStyle = "rgba(16,32,45,0.16)";
  pill(p.x - 58, p.y + 17, 116, 16, 8);

  ctx.fillStyle = "#10202d";
  pill(p.x - p.width * 0.5, p.y - p.height * 0.5, p.width, p.height, 9);
  ctx.fillStyle = "#2675ff";
  pill(p.x - 34, p.y - 26 + cabinBob, 68, 27, 8);
  ctx.fillStyle = "#fff";
  ctx.font = "900 12px Inter, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ANTI SUAP", p.x, p.y - 12 + cabinBob);

  ctx.fillStyle = "#f5b642";
  circle(p.x - 34, p.y + 15 + wheelBob, 9);
  circle(p.x + 34, p.y + 15 - wheelBob, 9);

  if (moving) {
    ctx.strokeStyle = "rgba(255,255,255,0.72)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.x - 18, p.y + 15 + wheelBob);
    ctx.lineTo(p.x - 50, p.y + 15 - wheelBob);
    ctx.moveTo(p.x + 18, p.y + 15 - wheelBob);
    ctx.lineTo(p.x + 50, p.y + 15 + wheelBob);
    ctx.stroke();
  }
}

function drawParticles() {
  const spark = assets.images.vfx;
  for (const particle of game.particles) {
    ctx.globalAlpha = Math.max(0, particle.life * 1.8);
    if (particle.spark && spark.complete && spark.naturalWidth) {
      const size = particle.radius * 7;
      ctx.drawImage(spark, particle.x - size * 0.5, particle.y - size * 0.5, size, size);
    } else {
      ctx.fillStyle = particle.color;
      circle(particle.x, particle.y, particle.radius);
    }
    ctx.globalAlpha = 1;
  }
}

function drawMessage() {
  if (scene !== "playing" || game.messageTimer <= 0) return;
  const alpha = Math.min(1, game.messageTimer);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(16, 32, 45, 0.74)";
  pill(width / 2 - 220, height * 0.22, 440, 42, 21);
  ctx.fillStyle = "#fff";
  ctx.font = "800 15px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(game.message, width / 2, height * 0.22 + 21, 400);
  ctx.globalAlpha = 1;
}

function updateHud() {
  ui.score.textContent = Math.max(0, Math.round(game.score));
  ui.level.textContent = `${game.levelIndex + 1}/${levels.length}`;
  ui.budget.textContent = Math.max(0, Math.round(game.budget));
  ui.time.textContent = Math.ceil(game.timeLeft);
  ui.integrity.textContent = `${Math.round(game.integrity)}%`;
  ui.missionText.textContent = levels[game.levelIndex].name;
  ui.levelGoal.textContent = levels[game.levelIndex].goal;
  ui.missionPanel.classList.toggle("level-hint-hidden", scene === "playing" && game.hintTimer <= 0 && !game.celebration.active);
  ui.strengthFill.style.transform = `scaleX(${game.progress / 100})`;
  ui.strengthFill.style.filter = game.integrity < 35 ? "saturate(1.8)" : "none";
  ui.startHighScore.textContent = highScore;
}

function circle(x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function pill(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function playerY() {
  return Math.min(height - 92, bridgeY() + 158);
}

function bridgeY() {
  return Math.max(288, height * 0.52);
}

function bridgeWidth() {
  return Math.min(560, width * 0.62);
}

function bridgeLeft() {
  return width * 0.5 - bridgeWidth() * 0.5;
}

function bridgeRight() {
  return width * 0.5 + bridgeWidth() * 0.5;
}

function gameLoop(time) {
  const dt = Math.min(0.033, (time - lastTime) / 1000 || 0);
  lastTime = time;
  update(dt);
  draw();
  requestAnimationFrame(gameLoop);
}

buttons.start.addEventListener("click", () => {
  audio.click();
  setScene("cinematic");
});
buttons.cinematicStart.addEventListener("click", startGame);
buttons.skipCinematic.addEventListener("click", startGame);
buttons.storyStart.addEventListener("click", startGame);
buttons.closeStory.addEventListener("click", () => {
  audio.click();
  setScene("start");
});
buttons.pause.addEventListener("click", pauseGame);
buttons.music.addEventListener("click", toggleMusic);
buttons.resume.addEventListener("click", resumeGame);
buttons.restart.addEventListener("click", startGame);
buttons.restartPause.addEventListener("click", startGame);
buttons.backToStart.addEventListener("click", () => {
  audio.click();
  setScene("start");
});
buttons.how.addEventListener("click", () => {
  audio.click();
  setScene("how");
});
buttons.closeHow.addEventListener("click", () => {
  audio.click();
  setScene("start");
});

document.querySelectorAll("[data-action]").forEach((button) => {
  const action = button.dataset.action;
  button.addEventListener("pointerdown", () => { input[action] = true; });
  button.addEventListener("pointerup", () => { input[action] = false; });
  button.addEventListener("pointercancel", () => { input[action] = false; });
  button.addEventListener("pointerleave", () => { input[action] = false; });
});

window.addEventListener("keydown", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") input.left = true;
  if (event.code === "ArrowRight" || event.code === "KeyD") input.right = true;
  if (event.code === "Escape") {
    if (scene === "playing") pauseGame();
    else if (scene === "paused") resumeGame();
  }
});

window.addEventListener("keyup", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") input.left = false;
  if (event.code === "ArrowRight" || event.code === "KeyD") input.right = false;
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
updateHud();
updateMusicButton();
setScene("start");
requestAnimationFrame(gameLoop);
