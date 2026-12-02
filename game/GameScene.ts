import Phaser from "phaser";

export type Difficulty = "easy" | "normal" | "hard";

type TouchInput = {
  left: boolean;
  right: boolean;
  jump: boolean;
  shoot: boolean;
};

type PlatformRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type DifficultySettings = {
  label: string;
  maxHitsPerLife: number;
  enemyHp: number;
  enemySpeed: number;
  enemyFireCooldown: number;
  enemyBulletSpeed: number;
  enemyRangeX: number;
};

type LevelConfig = {
  name: string;
  worldWidth: number;
  skyTop: number;
  skyBottom: number;
  accentColor: number;
  goalX: number;
  isFinalBossLevel?: boolean;
  grounds: Array<[number, number, number, number]>;
  stairs: Array<[number, number, number, number]>;
};

type TempPowerKind = "shield" | "overcharge" | "speed" | "heal";
type WeatherKind = "clear" | "rain" | "storm" | "fog" | "snow";

const WEATHER_LABELS: Record<WeatherKind, string> = {
  clear: "CLEAR NIGHT",
  rain: "NEON RAIN",
  storm: "CYBER STORM",
  fog: "TOXIC FOG",
  snow: "ASH FALL",
};

const POWER_NAMES = [
  "BASE",
  "RAPID FIRE",
  "DOUBLE SHOT",
  "2X DAMAGE",
  "TRIPLE + SPEED",
  "OMEGA MAX",
] as const;

const TEMP_POWER_LABELS: Record<TempPowerKind, { label: string; color: number }> = {
  shield: { label: "AEGIS SHIELD", color: 0x06f5e9 },
  overcharge: { label: "OVERCHARGE", color: 0xf472ff },
  speed: { label: "HYPER SPEED", color: 0x38bdf8 },
  heal: { label: "+2 HITS HEAL", color: 0x4ade80 },
};

const DIFFICULTY_CONFIG: Record<Difficulty, DifficultySettings> = {
  easy: {
    label: "EASY",
    maxHitsPerLife: 7,
    enemyHp: 1,
    enemySpeed: 75,
    enemyFireCooldown: 2100,
    enemyBulletSpeed: 300,
    enemyRangeX: 260,
  },
  normal: {
    label: "NORMAL",
    maxHitsPerLife: 5,
    enemyHp: 2,
    enemySpeed: 100,
    enemyFireCooldown: 1500,
    enemyBulletSpeed: 400,
    enemyRangeX: 340,
  },
  hard: {
    label: "HARD",
    maxHitsPerLife: 3,
    enemyHp: 3,
    enemySpeed: 135,
    enemyFireCooldown: 950,
    enemyBulletSpeed: 500,
    enemyRangeX: 420,
  },
};

const LEVELS: LevelConfig[] = [
  {
    name: "SECTOR 01 // NEON ROOFTOPS",
    worldWidth: 3600,
    skyTop: 0x060818,
    skyBottom: 0x220d3b,
    accentColor: 0x06f5e9,
    goalX: 3510,
    grounds: [
      [300, 505, 600, 36],
      [1030, 505, 500, 36],
      [1730, 505, 600, 36],
      [2550, 505, 700, 36],
      [3380, 505, 440, 36],
    ],
    stairs: [
      [720, 375, 160, 22],
      [960, 320, 140, 22],
      [1280, 365, 180, 22],
      [1540, 310, 150, 22],
      [1950, 380, 180, 22],
      [2240, 325, 160, 22],
      [2470, 375, 160, 22],
      [2790, 310, 200, 22],
      [3060, 365, 170, 22],
    ],
  },
  {
    name: "SECTOR 02 // SKYLINE BRIDGE",
    worldWidth: 4000,
    skyTop: 0x09061f,
    skyBottom: 0x350e42,
    accentColor: 0xf472ff,
    goalX: 3910,
    grounds: [
      [280, 505, 560, 36],
      [960, 505, 440, 36],
      [1620, 505, 480, 36],
      [2340, 505, 520, 36],
      [3100, 505, 540, 36],
      [3780, 505, 440, 36],
    ],
    stairs: [
      [620, 385, 150, 22],
      [860, 320, 150, 22],
      [1150, 270, 140, 22],
      [1420, 355, 170, 22],
      [1760, 305, 150, 22],
      [2040, 375, 170, 22],
      [2330, 315, 160, 22],
      [2640, 265, 150, 22],
      [2920, 355, 170, 22],
      [3250, 300, 170, 22],
      [3520, 365, 160, 22],
    ],
  },
  {
    name: "SECTOR 03 // CORE TOWER",
    worldWidth: 4400,
    skyTop: 0x120512,
    skyBottom: 0x3b0c1e,
    accentColor: 0xff3366,
    goalX: 4310,
    grounds: [
      [260, 505, 520, 36],
      [920, 505, 400, 36],
      [1540, 505, 440, 36],
      [2220, 505, 440, 36],
      [2900, 505, 480, 36],
      [3580, 505, 460, 36],
      [4180, 505, 440, 36],
    ],
    stairs: [
      [580, 380, 140, 22],
      [820, 310, 140, 22],
      [1080, 250, 140, 22],
      [1340, 345, 150, 22],
      [1650, 290, 150, 22],
      [1920, 365, 160, 22],
      [2210, 305, 150, 22],
      [2500, 250, 150, 22],
      [2780, 345, 160, 22],
      [3090, 290, 160, 22],
      [3390, 360, 150, 22],
      [3690, 300, 160, 22],
      [3930, 255, 150, 22],
    ],
  },
  {
    name: "SECTOR 04 // REACTOR GRID",
    worldWidth: 4800,
    skyTop: 0x051218,
    skyBottom: 0x0f2f3f,
    accentColor: 0x38bdf8,
    goalX: 4710,
    grounds: [
      [260, 505, 520, 36],
      [940, 505, 420, 36],
      [1600, 505, 420, 36],
      [2280, 505, 440, 36],
      [2980, 505, 440, 36],
      [3680, 505, 460, 36],
      [4560, 505, 480, 36],
    ],
    stairs: [
      [600, 385, 140, 22],
      [840, 315, 140, 22],
      [1120, 255, 140, 22],
      [1380, 345, 150, 22],
      [1720, 295, 150, 22],
      [2000, 365, 150, 22],
      [2300, 300, 150, 22],
      [2620, 245, 150, 22],
      [2920, 350, 160, 22],
      [3260, 290, 150, 22],
      [3560, 360, 150, 22],
      [3920, 295, 160, 22],
      [4180, 355, 160, 22],
    ],
  },
  {
    name: "SECTOR 05 // OMEGA CITADEL",
    worldWidth: 5200,
    skyTop: 0x16041c,
    skyBottom: 0x450a2c,
    accentColor: 0xfacc15,
    goalX: 5110,
    grounds: [
      [260, 505, 520, 36],
      [940, 505, 400, 36],
      [1600, 505, 400, 36],
      [2260, 505, 420, 36],
      [2940, 505, 420, 36],
      [3620, 505, 440, 36],
      [4300, 505, 440, 36],
      [4960, 505, 480, 36],
    ],
    stairs: [
      [600, 380, 140, 22],
      [840, 310, 140, 22],
      [1100, 245, 140, 22],
      [1360, 340, 150, 22],
      [1680, 285, 150, 22],
      [1960, 365, 150, 22],
      [2260, 300, 150, 22],
      [2560, 245, 150, 22],
      [2860, 345, 150, 22],
      [3180, 285, 150, 22],
      [3480, 360, 150, 22],
      [3820, 295, 160, 22],
      [4120, 245, 150, 22],
      [4440, 340, 160, 22],
      [4680, 290, 150, 22],
    ],
  },
  {
    name: "SECTOR 06 // FINAL BOSS ARENA",
    worldWidth: 1600,
    skyTop: 0x1a030c,
    skyBottom: 0x450a1e,
    accentColor: 0xff3366,
    goalX: 1490,
    isFinalBossLevel: true,
    grounds: [
      [800, 505, 1600, 36],
    ],
    stairs: [
      [420, 375, 180, 22],
      [800, 305, 200, 22],
      [1180, 375, 180, 22],
    ],
  },
];

type SfxKind = "shoot" | "enemyShoot" | "jump" | "hit" | "damage" | "win" | "powerup";

type SceneInitData = {
  levelIndex?: number;
  difficulty?: Difficulty;
  totalKills?: number;
  powerLevel?: number;
  lives?: number;
  hitsLeft?: number;
};

export default class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private playerAura?: Phaser.GameObjects.Arc;
  private bullets!: Phaser.Physics.Arcade.Group;
  private enemyBullets!: Phaser.Physics.Arcade.Group;
  private enemies!: Phaser.Physics.Arcade.Group;
  private powerups!: Phaser.Physics.Arcade.Group;
  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private goal!: Phaser.GameObjects.Rectangle;
  private goalLabel!: Phaser.GameObjects.Text;
  private goalUnlocked = false;

  private boss?: Phaser.Physics.Arcade.Sprite;
  private bossBarBg?: Phaser.GameObjects.Rectangle;
  private bossBarFill?: Phaser.GameObjects.Rectangle;
  private bossLabel?: Phaser.GameObjects.Text;

  private stairPlatforms: PlatformRect[] = [];
  private groundPlatforms: PlatformRect[] = [];

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: {
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    j: Phaser.Input.Keyboard.Key;
    f: Phaser.Input.Keyboard.Key;
  };

  private touch: TouchInput = {
    left: false,
    right: false,
    jump: false,
    shoot: false,
  };

  private jumpQueued = false;
  private facing: "left" | "right" = "right";
  private statusText!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private powerText!: Phaser.GameObjects.Text;
  private hpBars: Phaser.GameObjects.Rectangle[] = [];
  private bannerText?: Phaser.GameObjects.Text;

  private lastGrounded = false;
  private jumpCount = 0;

  private lastShotTime = 0;
  private kills = 0;
  private lives = 3;
  private readonly maxLives = 3;
  private hitsLeft = 5;
  private invulnerableUntil = 0;
  private won = false;

  private levelIndex = 0;
  private difficulty: Difficulty = "normal";
  private powerLevel = 0;

  private activeTempPower?: TempPowerKind;
  private tempPowerUntil = 0;

  private weather: WeatherKind = "rain";
  private weatherParticles: Array<{ shape: Phaser.GameObjects.Rectangle; vx: number; vy: number }> = [];
  private weatherFogOverlay?: Phaser.GameObjects.Rectangle;
  private weatherBadge?: Phaser.GameObjects.Text;
  private nextLightningAt = 0;
  private audioCtx?: AudioContext;

  constructor() {
    super("GameScene");
  }

  init(data?: SceneInitData) {
    const savedDifficulty = (this.registry.get("difficulty") as Difficulty | undefined) ?? "normal";
    const savedLevel = (this.registry.get("levelIndex") as number | undefined) ?? 0;
    const savedPower = (this.registry.get("powerLevel") as number | undefined) ?? 0;

    this.difficulty = data?.difficulty ?? savedDifficulty;
    this.levelIndex = Phaser.Math.Clamp(data?.levelIndex ?? savedLevel, 0, LEVELS.length - 1);

    // On Level 6 (Final Boss), hero occupies all 5 permanent powers
    const minPowerForLevel = this.levelIndex === LEVELS.length - 1 ? 5 : 0;
    this.powerLevel = Phaser.Math.Clamp(
      Math.max(minPowerForLevel, data?.powerLevel ?? savedPower),
      0,
      5,
    );
    this.kills = data?.totalKills ?? 0;

    const settings = DIFFICULTY_CONFIG[this.difficulty];
    this.lives = data?.lives ?? this.maxLives;
    this.hitsLeft = data?.hitsLeft ?? settings.maxHitsPerLife;

    this.registry.set("difficulty", this.difficulty);
    this.registry.set("levelIndex", this.levelIndex);
    this.registry.set("powerLevel", this.powerLevel);
  }

  preload() {
    this.load.image("hero-gun", "/assets/characters/hero-gun.png");
    this.load.image("enemy-bot", "/assets/characters/enemy-bot.png");
  }

  create() {
    this.invulnerableUntil = 0;
    this.won = false;
    this.goalUnlocked = false;
    this.jumpCount = 0;
    this.lastGrounded = false;
    this.facing = "right";
    this.weatherParticles = [];
    this.weatherFogOverlay = undefined;
    this.hpBars = [];
    this.bannerText = undefined;
    this.boss = undefined;
    this.activeTempPower = undefined;
    this.tempPowerUntil = 0;

    this.createTextures();
    this.createBackground();
    this.createWeatherSystem();
    this.createPlayer();
    this.createLevel();
    this.createCombatGroups();
    this.createEnemySpawner();
    this.createPowerupSpawns();
    this.createBoss();
    this.createHud();
    this.setupCamera();
    this.setupInput();

    this.game.events.emit("scene-state", {
      levelIndex: this.levelIndex,
      difficulty: this.difficulty,
    });

    this.game.events.on("touch-input", this.handleTouchInput, this);
    this.game.events.on("set-difficulty", this.handleSetDifficulty, this);
    this.game.events.on("set-level", this.handleSetLevel, this);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("touch-input", this.handleTouchInput, this);
      this.game.events.off("set-difficulty", this.handleSetDifficulty, this);
      this.game.events.off("set-level", this.handleSetLevel, this);
    });
  }

  private handleSetDifficulty(difficulty: Difficulty) {
    if (!DIFFICULTY_CONFIG[difficulty]) return;
    this.registry.set("difficulty", difficulty);
    this.scene.restart({
      levelIndex: this.levelIndex,
      difficulty,
      totalKills: 0,
      powerLevel: this.powerLevel,
    });
  }

  private handleSetLevel(levelIndex: number) {
    const clamped = Phaser.Math.Clamp(levelIndex, 0, LEVELS.length - 1);
    this.registry.set("levelIndex", clamped);
    this.scene.restart({
      levelIndex: clamped,
      difficulty: this.difficulty,
      totalKills: 0,
      powerLevel: clamped,
    });
  }

  private createTextures() {
    if (!this.textures.exists("bullet-tex")) {
      const tex = this.textures.createCanvas("bullet-tex", 18, 6);
      if (tex) {
        const ctx = tex.getContext();
        ctx.fillStyle = "#06f5e9";
        ctx.fillRect(0, 1, 18, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(4, 2, 12, 2);
        tex.refresh();
      }
    }

    if (!this.textures.exists("power-bullet-tex")) {
      const tex = this.textures.createCanvas("power-bullet-tex", 22, 8);
      if (tex) {
        const ctx = tex.getContext();
        ctx.fillStyle = "#f472ff";
        ctx.fillRect(0, 1, 22, 6);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(4, 2, 14, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(8, 3, 8, 2);
        tex.refresh();
      }
    }

    if (!this.textures.exists("enemy-bullet-tex")) {
      const tex = this.textures.createCanvas("enemy-bullet-tex", 14, 6);
      if (tex) {
        const ctx = tex.getContext();
        ctx.fillStyle = "#ff3366";
        ctx.fillRect(0, 1, 14, 4);
        ctx.fillStyle = "#ffdd57";
        ctx.fillRect(3, 2, 8, 2);
        tex.refresh();
      }
    }
  }

  private createBackground() {
    const { height } = this.scale;
    const level = LEVELS[this.levelIndex];

    const bg = this.add.graphics();
    bg.fillGradientStyle(level.skyTop, level.skyTop, level.skyBottom, level.skyBottom, 1);
    bg.fillRect(0, 0, level.worldWidth, height);
    bg.setScrollFactor(0.12);
    bg.setDepth(-12);

    const glow = this.add.circle(760, 130, 72, level.accentColor, 0.14);
    glow.setScrollFactor(0.05).setDepth(-11);

    const farSky = this.add.graphics();
    farSky.fillStyle(0x0c1028, 1);
    for (let x = 0; x < level.worldWidth + 300; x += 110) {
      const h = 150 + ((x * 23) % 190);
      farSky.fillRect(x, height - h, 86, h);
    }
    farSky.setScrollFactor(0.22).setDepth(-8);

    const skyline = this.add.graphics();
    for (let x = 0; x < level.worldWidth + 300; x += 90) {
      const buildingHeight = 110 + ((x * 17) % 175);
      const topY = height - buildingHeight;

      skyline.fillStyle(0x111633, 1);
      skyline.fillRect(x, topY, 66, buildingHeight);

      skyline.fillStyle(0x334155, 1);
      skyline.fillRect(x + 31, topY - 18, 2, 18);
      skyline.fillStyle(x % 180 === 0 ? 0xf472ff : level.accentColor, 0.85);
      skyline.fillRect(x + 30, topY - 21, 4, 4);

      skyline.fillStyle(level.accentColor, 0.48);
      for (let y = topY + 16; y < height - 24; y += 22) {
        skyline.fillRect(x + 12, y, 6, 8);
        skyline.fillRect(x + 30, y, 6, 8);
        skyline.fillRect(x + 48, y, 6, 8);
      }
    }
    skyline.setScrollFactor(0.36).setDepth(-5);

    const neon = this.add.graphics();
    neon.lineStyle(2, level.accentColor, 0.55);
    for (let x = 0; x < level.worldWidth + 300; x += 240) {
      neon.lineBetween(x, height - 115, x + 120, height - 115);
    }
    neon.setScrollFactor(0.45).setDepth(-4);
  }

  private createWeatherSystem() {
    const { width, height } = this.scale;
    this.weatherFogOverlay = this.add
      .rectangle(width / 2, height / 2, width, height, 0x7c3aed, 0)
      .setScrollFactor(0)
      .setDepth(-1);

    this.weatherBadge = this.add
      .text(width - 245, 52, "", {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#c4b5fd",
        backgroundColor: "#080b20",
        padding: { x: 6, y: 3 },
      })
      .setScrollFactor(0)
      .setDepth(21);

    const allWeathers: WeatherKind[] = ["clear", "rain", "storm", "fog", "snow"];
    this.applyWeather(allWeathers[Phaser.Math.Between(0, allWeathers.length - 1)]);

    // Randomly shift weather every 15 seconds
    this.time.addEvent({
      delay: 15000,
      loop: true,
      callback: () => {
        if (this.won) return;
        const choices = allWeathers.filter((w) => w !== this.weather);
        const next = choices[Phaser.Math.Between(0, choices.length - 1)];
        this.applyWeather(next);
      },
    });
  }

  private applyWeather(next: WeatherKind) {
    this.weather = next;
    for (const p of this.weatherParticles) {
      p.shape.destroy();
    }
    this.weatherParticles = [];

    const { width, height } = this.scale;
    const accent = LEVELS[this.levelIndex].accentColor;

    this.weatherFogOverlay?.setFillStyle(
      next === "fog" ? 0x5b21b6 : 0x06f5e9,
      next === "fog" ? 0.18 : 0,
    );

    if (next === "rain" || next === "storm") {
      const count = next === "storm" ? 75 : 42;
      const speedMin = next === "storm" ? 440 : 260;
      const speedMax = next === "storm" ? 640 : 420;
      const vx = next === "storm" ? -110 : -40;
      for (let i = 0; i < count; i++) {
        const shape = this.add
          .rectangle(
            Phaser.Math.Between(0, width),
            Phaser.Math.Between(0, height),
            1.5,
            Phaser.Math.Between(12, 22),
            next === "storm" ? 0xe0f2fe : accent,
            next === "storm" ? 0.28 : 0.18,
          )
          .setScrollFactor(0)
          .setDepth(-2);
        this.weatherParticles.push({
          shape,
          vx,
          vy: Phaser.Math.Between(speedMin, speedMax),
        });
      }
      this.nextLightningAt = this.time.now + Phaser.Math.Between(2500, 5000);
    } else if (next === "snow") {
      for (let i = 0; i < 48; i++) {
        const size = Phaser.Math.Between(2, 4);
        const shape = this.add
          .rectangle(
            Phaser.Math.Between(0, width),
            Phaser.Math.Between(0, height),
            size,
            size,
            0xe2e8f0,
            0.45,
          )
          .setScrollFactor(0)
          .setDepth(-2);
        this.weatherParticles.push({
          shape,
          vx: Phaser.Math.Between(-25, 25),
          vy: Phaser.Math.Between(45, 95),
        });
      }
    } else if (next === "fog") {
      for (let i = 0; i < 20; i++) {
        const shape = this.add
          .rectangle(
            Phaser.Math.Between(0, width),
            Phaser.Math.Between(120, height - 40),
            Phaser.Math.Between(70, 140),
            Phaser.Math.Between(14, 28),
            0xa78bfa,
            0.09,
          )
          .setScrollFactor(0)
          .setDepth(-2);
        this.weatherParticles.push({
          shape,
          vx: Phaser.Math.Between(-45, -18),
          vy: 0,
        });
      }
    } else {
      // Clear night: subtle floating embers
      for (let i = 0; i < 18; i++) {
        const shape = this.add
          .rectangle(
            Phaser.Math.Between(0, width),
            Phaser.Math.Between(0, height),
            2,
            2,
            accent,
            0.3,
          )
          .setScrollFactor(0)
          .setDepth(-2);
        this.weatherParticles.push({
          shape,
          vx: Phaser.Math.Between(-15, 15),
          vy: Phaser.Math.Between(-25, -10),
        });
      }
    }

    this.weatherBadge?.setText(`WEATHER: ${WEATHER_LABELS[next]}`);
  }

  private createLevel() {
    const level = LEVELS[this.levelIndex];
    const worldHeight = 640;

    this.physics.world.setBounds(0, 0, level.worldWidth, worldHeight);

    this.platforms = this.physics.add.staticGroup();
    this.stairPlatforms = [];
    this.groundPlatforms = [];

    const addPlatform = (
      x: number,
      y: number,
      width: number,
      height = 24,
      isStair = false,
    ) => {
      const platform = this.add.rectangle(x, y, width, height, 0x15223b);

      this.add.rectangle(x, y - height / 2 + 6, width - 6, 2, 0x253b63).setDepth(1);
      this.add.rectangle(x, y - height / 2, width, 4, level.accentColor).setDepth(1);

      this.platforms.add(platform);
      if (isStair) {
        this.stairPlatforms.push({ x, y, width, height });
      } else {
        this.groundPlatforms.push({ x, y, width, height });
      }
      return platform;
    };

    for (const [x, y, w, h] of level.grounds) {
      addPlatform(x, y, w, h, false);
    }
    for (const [x, y, w, h] of level.stairs) {
      addPlatform(x, y, w, h, true);
    }

    this.physics.add.collider(this.player, this.platforms);

    this.goal = this.add.rectangle(level.goalX, 442, 24, 90, 0x475569, 0.45);
    this.goal.setDepth(-1);
    this.physics.add.existing(this.goal, true);

    this.goalLabel = this.add
      .text(level.goalX, 384, "LOCKED", {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#ff3366",
        backgroundColor: "#080b20",
        padding: { x: 4, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.physics.add.overlap(this.player, this.goal, () => {
      if (this.won || !this.goalUnlocked) return;
      this.won = true;
      this.playSfx("win");
      this.physics.pause();

      const hasNextLevel = this.levelIndex < LEVELS.length - 1;
      const nextPowerLevel = Math.min(5, this.powerLevel + 1);
      const unlockedPowerName = POWER_NAMES[nextPowerLevel];
      const message = hasNextLevel
        ? `SECTOR 0${this.levelIndex + 1} CLEAR!  +POWER: ${unlockedPowerName}`
        : "FINAL BOSS DEFEATED! ALL 6 SECTORS CLEAR!";

      this.bannerText = this.add
        .text(this.scale.width / 2, this.scale.height / 2, message, {
          fontFamily: "monospace",
          fontSize: "18px",
          color: "#06f5e9",
          backgroundColor: "#080b20",
          padding: { x: 16, y: 12 },
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(30);

      if (hasNextLevel) {
        this.time.delayedCall(2100, () => {
          this.scene.restart({
            levelIndex: this.levelIndex + 1,
            difficulty: this.difficulty,
            totalKills: this.kills,
            powerLevel: nextPowerLevel,
            lives: this.lives,
            hitsLeft: this.hitsLeft,
          });
        });
      }
    });

    this.registry.set("worldWidth", level.worldWidth);
  }

  private createPlayer() {
    this.player = this.physics.add.sprite(100, 410, "hero-gun");

    this.player.setDepth(5);
    this.player.setCollideWorldBounds(true);
    this.player.setBounce(0);
    this.player.setDragX(1500);

    // Visible power scaling: hero grows slightly stronger/larger with permanent power
    const heroScale = 0.85 + Math.min(this.powerLevel, 5) * 0.04;
    this.player.setScale(heroScale);
    this.player.setSize(36, 78).setOffset(30, 14);
    this.applyPlayerMovementStats();

    // Visible glowing power aura around the hero when powerLevel > 0
    if (this.powerLevel > 0) {
      const auraColors = [0x06f5e9, 0x06f5e9, 0xa78bfa, 0xf472ff, 0xfacc15, 0xff3366];
      const color = auraColors[this.powerLevel] ?? 0x06f5e9;
      this.playerAura = this.add
        .circle(this.player.x, this.player.y, 44, color, 0.14)
        .setStrokeStyle(2, color, 0.65)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(4);
      this.tweens.add({
        targets: this.playerAura,
        scale: 1.12,
        alpha: 0.28,
        duration: 550,
        yoyo: true,
        repeat: -1,
      });
    }
  }

  private applyPlayerMovementStats() {
    const hasSpeedBoost = this.powerLevel >= 4 || this.activeTempPower === "speed";
    this.player.setMaxVelocity(hasSpeedBoost ? 380 : 300, 850);
  }

  private createCombatGroups() {
    this.bullets = this.physics.add.group({
      allowGravity: false,
      maxSize: 120,
    });

    this.enemyBullets = this.physics.add.group({
      allowGravity: false,
      maxSize: 120,
    });

    this.enemies = this.physics.add.group();
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.collider(this.enemyBullets, this.platforms, (bulletObj) => {
      bulletObj.destroy();
    });

    this.physics.add.overlap(this.bullets, this.enemies, (bulletObj, enemyObj) => {
      const bullet = bulletObj as Phaser.Physics.Arcade.Image;
      const enemy = enemyObj as Phaser.Physics.Arcade.Sprite;

      const hitDir = (bullet.body as Phaser.Physics.Arcade.Body).velocity.x >= 0 ? 1 : -1;
      const damage = (bullet.getData("damage") as number) || 1;
      bullet.destroy();
      this.playSfx("hit");

      const nextHp = ((enemy.getData("hp") as number) || 1) - damage;
      enemy.setData("hp", nextHp);

      if (enemy === this.boss) {
        this.updateBossBar();
      }

      if (nextHp > 0) {
        enemy.setTint(0xffffff);
        enemy.setX(
          Phaser.Math.Clamp(
            enemy.x + hitDir * 6,
            (enemy.getData("patrolMinX") as number) ?? enemy.x - 10,
            (enemy.getData("patrolMaxX") as number) ?? enemy.x + 10,
          ),
        );
        this.time.delayedCall(80, () => {
          if (enemy.active) {
            if (enemy === this.boss) {
              enemy.setTint(LEVELS[this.levelIndex].isFinalBossLevel ? 0xff4d6d : 0xff99cc);
            } else {
              enemy.clearTint();
            }
          }
        });
        return;
      }

      this.spawnHitBurst(enemy.x, enemy.y);
      if (enemy === this.boss) {
        this.onBossDefeated(enemy.x, enemy.y);
      }
      enemy.destroy();

      this.kills++;
      this.cameras.main.shake(enemy === this.boss ? 180 : 70, enemy === this.boss ? 0.012 : 0.005);
    });

    this.physics.add.overlap(this.player, this.enemyBullets, (_playerObj, bulletObj) => {
      if (this.won) return;
      (bulletObj as Phaser.Physics.Arcade.Image).destroy();
      this.damagePlayer();
    });

    this.physics.add.overlap(this.player, this.enemies, () => {
      if (this.won) return;
      this.damagePlayer();
    });
  }

  private damagePlayer() {
    if (this.time.now < this.invulnerableUntil || this.won) return;
    if (this.activeTempPower === "shield" && this.time.now < this.tempPowerUntil) {
      // Shield absorbs hit
      this.invulnerableUntil = this.time.now + 350;
      this.cameras.main.flash(90, 6, 245, 233);
      return;
    }

    const settings = DIFFICULTY_CONFIG[this.difficulty];
    this.hitsLeft = Math.max(0, this.hitsLeft - 1);
    this.playSfx("damage");
    this.cameras.main.flash(140, 255, 51, 102);
    this.cameras.main.shake(100, 0.007);

    if (this.hitsLeft <= 0) {
      this.lives = Math.max(0, this.lives - 1);
      if (this.lives <= 0) {
        // Restart on the SAME level and KEEP all occupied permanent powers
        this.scene.restart({
          levelIndex: this.levelIndex,
          difficulty: this.difficulty,
          totalKills: 0,
          powerLevel: this.powerLevel,
          lives: this.maxLives,
          hitsLeft: settings.maxHitsPerLife,
        });
        return;
      }
      this.hitsLeft = settings.maxHitsPerLife;
      this.cameras.main.flash(220, 244, 114, 255);
    }

    this.updateHpHud();

    this.invulnerableUntil = this.time.now + 1000;
    this.player.setVelocityY(-220);
    this.tweens.add({
      targets: this.player,
      alpha: 0.35,
      duration: 90,
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        if (this.player?.active) this.player.setAlpha(1);
      },
    });
  }

  private createEnemySpawner() {
    const level = LEVELS[this.levelIndex];
    // Level 6 has ONLY ONE boss (the Final Boss) and no regular enemies
    if (level.isFinalBossLevel) return;

    const settings = DIFFICULTY_CONFIG[this.difficulty];

    for (const stair of this.stairPlatforms) {
      const topY = stair.y - stair.height / 2 - 42;
      const minX = stair.x - stair.width / 2 + 28;
      const maxX = stair.x + stair.width / 2 - 28;
      this.spawnEnemyAt(stair.x, topY, minX, maxX, -settings.enemySpeed);
    }

    for (let i = 1; i < this.groundPlatforms.length - 1; i++) {
      const ground = this.groundPlatforms[i];
      const minX = ground.x - ground.width / 2 + 28;
      const maxX = ground.x + ground.width / 2 - 28;
      this.spawnEnemyAt(ground.x, 420, minX, maxX, -settings.enemySpeed);
    }
  }

  private createPowerupSpawns() {
    this.powerups = this.physics.add.group({
      allowGravity: false,
    });

    const level = LEVELS[this.levelIndex];
    const pool: TempPowerKind[] = ["shield", "overcharge", "speed", "heal"];
    // More random collectible power-ups as the level increases
    const count = level.isFinalBossLevel ? 2 : 2 + this.levelIndex;

    const candidates = this.stairPlatforms.length > 0 ? this.stairPlatforms : this.groundPlatforms;
    for (let i = 0; i < count; i++) {
      const plat = candidates[Math.floor(((i + 0.5) * candidates.length) / count)];
      if (!plat) continue;

      const kind = pool[Phaser.Math.Between(0, pool.length - 1)];
      const info = TEMP_POWER_LABELS[kind];
      const orbY = plat.y - plat.height / 2 - 26;

      const orb = this.add
        .circle(plat.x, orbY, 12, info.color, 0.85)
        .setStrokeStyle(2, 0xffffff, 0.9)
        .setDepth(6);

      this.powerups.add(orb);
      (orb.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
      orb.setData("kind", kind);

      this.tweens.add({
        targets: orb,
        y: orbY - 8,
        scale: 1.15,
        duration: 600,
        yoyo: true,
        repeat: -1,
      });
    }

    this.physics.add.overlap(this.player, this.powerups, (_playerObj, orbObj) => {
      const orb = orbObj as Phaser.GameObjects.Arc;
      const kind = orb.getData("kind") as TempPowerKind;
      const ox = orb.x;
      const oy = orb.y;
      orb.destroy();

      this.activateTempPower(kind, ox, oy);
    });
  }

  private activateTempPower(kind: TempPowerKind, x: number, y: number) {
    const info = TEMP_POWER_LABELS[kind];
    this.playSfx("powerup");

    if (kind === "heal") {
      const maxHits = DIFFICULTY_CONFIG[this.difficulty].maxHitsPerLife;
      this.hitsLeft = Math.min(maxHits, this.hitsLeft + 2);
      this.updateHpHud();
    } else {
      this.activeTempPower = kind;
      this.tempPowerUntil = this.time.now + 8000;
      this.applyPlayerMovementStats();
    }

    const popup = this.add
      .text(x, y - 16, info.label, {
        fontFamily: "monospace",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#ffffff",
        backgroundColor: "#080b20",
        padding: { x: 6, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(15);

    this.tweens.add({
      targets: popup,
      y: y - 48,
      alpha: 0,
      duration: 900,
      onComplete: () => popup.destroy(),
    });
  }

  private createBoss() {
    const level = LEVELS[this.levelIndex];
    const lastGround = this.groundPlatforms[this.groundPlatforms.length - 1];
    const isFinal = Boolean(level.isFinalBossLevel);
    const bossX = isFinal ? 1120 : level.goalX - 180;
    const minX = isFinal ? 520 : lastGround.x - lastGround.width / 2 + 36;
    const maxX = level.goalX - 70;
    const bossHp = isFinal ? 24 : 5 + this.levelIndex * 2;

    const boss = this.enemies.create(bossX, isFinal ? 360 : 395, "enemy-bot") as Phaser.Physics.Arcade.Sprite;
    boss.setScale(isFinal ? 1.5 : 1.18);
    boss.setDepth(6);
    boss.setTint(isFinal ? 0xff4d6d : 0xff99cc);
    boss.setSize(40, 76).setOffset(26, 12);
    boss.setBounce(0);
    boss.setVelocityX(isFinal ? -120 : -85);
    boss.setData("patrolMinX", minX);
    boss.setData("patrolMaxX", maxX);
    boss.setData("patrolSpeed", isFinal ? 120 : 85);
    boss.setData("hp", bossHp);
    boss.setData("maxHp", bossHp);
    boss.setData("isBoss", true);
    boss.setData("isFinalBoss", isFinal);
    boss.setData("aiState", "patrol");
    boss.setData("alertUntil", 0);
    boss.setData("nextFireAt", 0);

    this.boss = boss;
    this.bossBarBg = this.add.rectangle(boss.x, boss.y - 72, isFinal ? 104 : 68, 8, 0x080b20, 0.9).setDepth(10);
    this.bossBarFill = this.add.rectangle(boss.x, boss.y - 72, isFinal ? 100 : 64, 5, 0xff3366, 1).setDepth(11);
    this.bossLabel = this.add
      .text(boss.x, boss.y - 86, isFinal ? "FINAL OMEGA BOSS" : `SECTOR 0${this.levelIndex + 1} BOSS`, {
        fontFamily: "monospace",
        fontSize: isFinal ? "11px" : "9px",
        color: "#ffdd57",
      })
      .setOrigin(0.5)
      .setDepth(11);
  }

  private updateBossBar() {
    if (!this.boss?.active || !this.bossBarFill || !this.bossBarBg || !this.bossLabel) return;
    const hp = Math.max(0, (this.boss.getData("hp") as number) || 0);
    const maxHp = (this.boss.getData("maxHp") as number) || 1;
    const fullW = this.boss.getData("isFinalBoss") ? 100 : 64;
    this.bossBarFill.width = Math.max(0, fullW * (hp / maxHp));
  }

  private onBossDefeated(x: number, y: number) {
    this.bossBarBg?.destroy();
    this.bossBarFill?.destroy();
    this.bossLabel?.destroy();
    this.boss = undefined;

    this.goalUnlocked = true;
    this.playSfx("powerup");

    this.goal.setFillStyle(0xf472ff, 0.9);
    this.tweens.add({
      targets: this.goal,
      alpha: 0.35,
      duration: 500,
      yoyo: true,
      repeat: -1,
    });
    this.goalLabel.setText("EXTRACT →").setColor("#06f5e9");

    this.spawnHitBurst(x, y - 16);
    this.spawnHitBurst(x + 18, y + 10);
  }

  private spawnEnemyAt(
    x: number,
    y: number,
    patrolMinX: number,
    patrolMaxX: number,
    speed: number,
  ) {
    const settings = DIFFICULTY_CONFIG[this.difficulty];
    const enemy = this.enemies.create(x, y, "enemy-bot") as Phaser.Physics.Arcade.Sprite;
    enemy.setScale(0.85);
    enemy.setDepth(5);
    enemy.setSize(40, 76).setOffset(26, 12);
    enemy.setBounce(0);
    enemy.setVelocityX(speed);
    enemy.setFlipX(speed > 0);
    enemy.setData("patrolMinX", patrolMinX);
    enemy.setData("patrolMaxX", patrolMaxX);
    enemy.setData("patrolSpeed", Math.abs(speed));
    enemy.setData("hp", settings.enemyHp);
    enemy.setData("aiState", "patrol");
    enemy.setData("alertUntil", 0);
    enemy.setData("nextFireAt", 0);
  }

  private fireEnemyBullet(enemy: Phaser.Physics.Arcade.Sprite, dir: 1 | -1) {
    const settings = DIFFICULTY_CONFIG[this.difficulty];
    const isBoss = Boolean(enemy.getData("isBoss"));
    const isFinal = Boolean(enemy.getData("isFinalBoss"));
    const muzzleX = enemy.x + dir * (isFinal ? 58 : isBoss ? 44 : 32);
    const muzzleY = enemy.y - (isFinal ? 12 : isBoss ? 8 : 6);

    const patterns: Array<{ dy: number; vy: number }> = isFinal
      ? [
          { dy: -12, vy: -70 },
          { dy: 0, vy: 0 },
          { dy: 12, vy: 70 },
        ]
      : isBoss
        ? [
            { dy: -10, vy: 0 },
            { dy: 8, vy: 0 },
          ]
        : [{ dy: 0, vy: 0 }];

    for (const p of patterns) {
      const bullet = this.enemyBullets.create(
        muzzleX,
        muzzleY + p.dy,
        "enemy-bullet-tex",
      ) as Phaser.Physics.Arcade.Image;
      if (!bullet) continue;

      bullet.setDepth(6);
      bullet.setScale(isBoss ? 1.45 : 1.2);
      bullet.setBlendMode(Phaser.BlendModes.ADD);
      bullet.setFlipX(dir < 0);
      (bullet.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
      bullet.setVelocity(dir * settings.enemyBulletSpeed, p.vy);

      this.time.delayedCall(1800, () => {
        if (bullet.active) bullet.destroy();
      });
    }

    const cam = this.cameras.main;
    if (enemy.x >= cam.scrollX - 40 && enemy.x <= cam.scrollX + this.scale.width + 40) {
      this.playSfx("enemyShoot");
    }

    const flash = this.add
      .circle(muzzleX, muzzleY, isBoss ? 9 : 6, 0xff3366, 0.9)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(7);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      scale: 1.8,
      duration: 85,
      onComplete: () => flash.destroy(),
    });
  }

  private fireBullet() {
    const overcharged = this.activeTempPower === "overcharge" && this.time.now < this.tempPowerUntil;
    const cooldown = overcharged ? 95 : this.powerLevel >= 1 ? 120 : 190;
    if (this.won || this.time.now - this.lastShotTime < cooldown) {
      return;
    }

    this.lastShotTime = this.time.now;
    const dir = this.facing === "left" ? -1 : 1;
    const muzzleX = this.player.x + dir * 38;
    const muzzleY = this.player.y - 12;

    const bulletSpeed = this.powerLevel >= 1 ? 880 : 740;
    const damage = this.powerLevel >= 5 || overcharged ? 2 : this.powerLevel >= 3 ? 2 : 1;
    const textureKey = this.powerLevel >= 3 || overcharged ? "power-bullet-tex" : "bullet-tex";

    const shots: Array<{ dy: number; vy: number }> =
      this.powerLevel >= 4 || overcharged
        ? [
            { dy: -6, vy: -90 },
            { dy: 0, vy: 0 },
            { dy: 6, vy: 90 },
          ]
        : this.powerLevel >= 2
          ? [
              { dy: -6, vy: 0 },
              { dy: 6, vy: 0 },
            ]
          : [{ dy: 0, vy: 0 }];

    for (const shot of shots) {
      const bullet = this.bullets.create(
        muzzleX,
        muzzleY + shot.dy,
        textureKey,
      ) as Phaser.Physics.Arcade.Image;
      if (!bullet) continue;

      bullet.setDepth(6);
      bullet.setScale(this.powerLevel >= 3 ? 1.4 : 1.3);
      bullet.setBlendMode(Phaser.BlendModes.ADD);
      bullet.setFlipX(dir < 0);
      bullet.setData("damage", damage);
      (bullet.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
      bullet.setVelocity(dir * bulletSpeed, shot.vy);

      this.time.delayedCall(1200, () => {
        if (bullet.active) bullet.destroy();
      });
    }

    this.playSfx("shoot");

    const flash = this.add
      .circle(muzzleX, muzzleY, 7, this.powerLevel >= 3 ? 0xf472ff : 0x06f5e9, 0.9)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(7);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      scale: 2,
      duration: 85,
      onComplete: () => flash.destroy(),
    });

    const shell = this.add.rectangle(this.player.x + dir * 10, muzzleY, 3, 2, 0xf472ff).setDepth(6);
    this.tweens.add({
      targets: shell,
      x: shell.x - dir * 18,
      y: shell.y + 18,
      alpha: 0,
      duration: 240,
      onComplete: () => shell.destroy(),
    });
  }

  private spawnHitBurst(x: number, y: number) {
    const ring = this.add
      .circle(x, y, 8, 0xff3366, 0.45)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(8);
    this.tweens.add({
      targets: ring,
      scale: 2.8,
      alpha: 0,
      duration: 200,
      onComplete: () => ring.destroy(),
    });

    for (let i = 0; i < 8; i++) {
      const spark = this.add
        .rectangle(x, y, 5, 5, i % 2 === 0 ? 0xff3366 : 0x06f5e9)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(8);
      const angle = (Math.PI * 2 * i) / 8;
      this.tweens.add({
        targets: spark,
        x: x + Math.cos(angle) * 34,
        y: y + Math.sin(angle) * 34,
        alpha: 0,
        duration: 240,
        onComplete: () => spark.destroy(),
      });
    }
  }

  private createHud() {
    const level = LEVELS[this.levelIndex];
    const settings = DIFFICULTY_CONFIG[this.difficulty];

    this.add
      .rectangle(220, 50, 420, 82, 0x080b20, 0.85)
      .setScrollFactor(0)
      .setDepth(20);

    this.add
      .text(18, 14, `${level.name}  ·  ${settings.label}`, {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#06f5e9",
        fontStyle: "bold",
      })
      .setScrollFactor(0)
      .setDepth(21);

    this.livesText = this.add
      .text(18, 37, `LIVES ${this.lives}/${this.maxLives}  //  HITS`, {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#c4b5fd",
      })
      .setScrollFactor(0)
      .setDepth(21);

    for (let i = 0; i < settings.maxHitsPerLife; i++) {
      const bar = this.add
        .rectangle(168 + i * 18, 42, 13, 8, i < this.hitsLeft ? 0x06f5e9 : 0x334155, i < this.hitsLeft ? 1 : 0.45)
        .setScrollFactor(0)
        .setDepth(21);
      this.hpBars.push(bar);
    }

    this.powerText = this.add
      .text(18, 60, `POWER: ${POWER_NAMES[this.powerLevel]}`, {
        fontFamily: "monospace",
        fontSize: "10px",
        color: this.powerLevel > 0 ? "#facc15" : "#94a3b8",
      })
      .setScrollFactor(0)
      .setDepth(21);

    this.statusText = this.add
      .text(0, 0, "", {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#ffffff",
        backgroundColor: "#111633",
        padding: { x: 8, y: 6 },
      })
      .setScrollFactor(0)
      .setDepth(21);

    this.statusText.setPosition(this.scale.width - 245, 20);

    this.scale.on("resize", (size: Phaser.Structs.Size) => {
      this.statusText.setPosition(size.width - 245, 20);
    });
  }

  private updateHpHud() {
    this.livesText.setText(`LIVES ${this.lives}/${this.maxLives}  //  HITS`);
    this.hpBars.forEach((bar, index) => {
      const active = index < this.hitsLeft;
      bar.setFillStyle(active ? 0x06f5e9 : 0x334155, active ? 1 : 0.45);
    });
  }

  private setupCamera() {
    const level = LEVELS[this.levelIndex];
    this.cameras.main.setBounds(0, 0, level.worldWidth, this.scale.height);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setDeadzone(100, 40);
  }

  private setupInput() {
    if (!this.input.keyboard) {
      throw new Error("Keyboard input is unavailable.");
    }

    this.cursors = this.input.keyboard.createCursorKeys();

    this.keys = {
      a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      j: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J),
      f: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F),
    };

    this.input.keyboard.on("keydown", (event: KeyboardEvent) => {
      if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
      ) {
        this.jumpQueued = true;
      }

      if (event.code === "KeyR") {
        const settings = DIFFICULTY_CONFIG[this.difficulty];
        this.scene.restart({
          levelIndex: this.won ? 0 : this.levelIndex,
          difficulty: this.difficulty,
          totalKills: 0,
          powerLevel: this.powerLevel,
          lives: this.maxLives,
          hitsLeft: settings.maxHitsPerLife,
        });
      }
    });
  }

  private handleTouchInput(input: TouchInput) {
    this.touch = input;

    if (input.jump) {
      this.jumpQueued = true;
    }
  }

  private playSfx(kind: SfxKind) {
    try {
      const AudioCtx = window.AudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      const ctx = this.audioCtx;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (kind === "shoot") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (kind === "enemyShoot") {
        osc.type = "square";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (kind === "jump") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.1);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (kind === "hit") {
        osc.type = "square";
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (kind === "damage") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.2);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (kind === "powerup") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.setValueAtTime(495, now + 0.08);
        osc.frequency.setValueAtTime(660, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (kind === "win") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(660, now + 0.1);
        osc.frequency.setValueAtTime(880, now + 0.2);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      }
    } catch {
      // Ignore audio errors when autoplay or Web Audio is unavailable.
    }
  }

  update(_time: number, delta: number) {
    const dt = delta / 1000;
    for (const p of this.weatherParticles) {
      p.shape.x += p.vx * dt;
      p.shape.y += p.vy * dt;

      if (p.shape.y > this.scale.height + 30) {
        p.shape.y = -20;
        p.shape.x = Phaser.Math.Between(0, this.scale.width + 60);
      } else if (p.shape.y < -30) {
        p.shape.y = this.scale.height + 20;
        p.shape.x = Phaser.Math.Between(0, this.scale.width);
      }

      if (p.shape.x < -150) {
        p.shape.x = this.scale.width + 100;
      } else if (p.shape.x > this.scale.width + 150) {
        p.shape.x = -100;
      }
    }

    if (this.weather === "storm" && !this.won && this.time.now >= this.nextLightningAt) {
      this.nextLightningAt = this.time.now + Phaser.Math.Between(3500, 7000);
      this.cameras.main.flash(90, 200, 230, 255);
    }

    if (!this.player?.active || this.won) return;

    // Expire temporary pickup power after 8s
    if (this.activeTempPower && this.time.now >= this.tempPowerUntil) {
      this.activeTempPower = undefined;
      this.applyPlayerMovementStats();
    }

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down || body.touching.down;

    if (onGround && !this.lastGrounded) {
      this.jumpCount = 0;
    }

    this.lastGrounded = onGround;

    const left =
      this.cursors.left.isDown ||
      this.keys.a.isDown ||
      this.touch.left;

    const right =
      this.cursors.right.isDown ||
      this.keys.d.isDown ||
      this.touch.right;

    const hasSpeedBoost = this.powerLevel >= 4 || this.activeTempPower === "speed";
    const accel = hasSpeedBoost ? 1450 : 1200;
    if (left && !right) {
      this.player.setAccelerationX(-accel);
      this.facing = "left";
    } else if (right && !left) {
      this.player.setAccelerationX(accel);
      this.facing = "right";
    } else {
      this.player.setAccelerationX(0);
    }

    const maxJumps = this.powerLevel >= 4 || this.activeTempPower === "speed" ? 3 : 2;
    if (this.jumpQueued) {
      if (onGround) {
        this.jumpCount = 0;
      }

      if (this.jumpCount < maxJumps) {
        this.player.setVelocityY(-430);
        this.jumpCount++;
        this.playSfx("jump");
      }

      this.jumpQueued = false;
    }

    if (onGround) {
      this.jumpCount = 0;
    }

    const shooting =
      this.keys.j.isDown ||
      this.keys.f.isDown ||
      this.touch.shoot;

    if (shooting) {
      this.fireBullet();
    }

    const isMoving = Math.abs(body.velocity.x) > 15;
    if (!onGround) {
      this.player.setAngle(this.facing === "left" ? -4 : 4);
    } else if (isMoving) {
      this.player.setAngle(this.facing === "left" ? -2 : 2);
    } else {
      this.player.setAngle(0);
    }

    this.player.setFlipX(this.facing === "left");
    this.playerAura?.setPosition(this.player.x, this.player.y);

    if (this.activeTempPower && this.time.now < this.tempPowerUntil) {
      const secs = Math.ceil((this.tempPowerUntil - this.time.now) / 1000);
      this.powerText.setText(
        `POWER: ${POWER_NAMES[this.powerLevel]}  |  ${TEMP_POWER_LABELS[this.activeTempPower].label} (${secs}s)`,
      );
    } else {
      this.powerText.setText(`POWER: ${POWER_NAMES[this.powerLevel]}`);
    }

    // Keep Boss HP bar aligned over the boss
    if (this.boss?.active && this.bossBarBg && this.bossBarFill && this.bossLabel) {
      const yOffset = this.boss.getData("isFinalBoss") ? 80 : 66;
      this.bossBarBg.setPosition(this.boss.x, this.boss.y - yOffset);
      this.bossBarFill.setPosition(this.boss.x, this.boss.y - yOffset);
      this.bossLabel.setPosition(this.boss.x, this.boss.y - yOffset - 13);
    }

    const settings = DIFFICULTY_CONFIG[this.difficulty];
    const enemyRangeY = 95;
    const alertDelayMs = 350;

    this.enemies.children.each((obj) => {
      const enemy = obj as Phaser.Physics.Arcade.Sprite;
      if (!enemy.active) return true;

      const minX = enemy.getData("patrolMinX") as number | undefined;
      const maxX = enemy.getData("patrolMaxX") as number | undefined;
      const patrolSpeed = enemy.getData("patrolSpeed") as number | undefined;
      const enemyBody = enemy.body as Phaser.Physics.Arcade.Body;
      const isBoss = Boolean(enemy.getData("isBoss"));

      const dx = this.player.x - enemy.x;
      const dy = Math.abs(this.player.y - enemy.y);
      const rangeX = isBoss ? settings.enemyRangeX + 120 : settings.enemyRangeX;
      const inRange = Math.abs(dx) <= rangeX && dy <= (isBoss ? 180 : enemyRangeY);

      if (inRange) {
        const dir: 1 | -1 = dx >= 0 ? 1 : -1;
        enemy.setVelocityX(0);
        enemy.setFlipX(dir > 0);

        const aiState = (enemy.getData("aiState") as string) || "patrol";
        if (aiState === "patrol") {
          enemy.setData("aiState", "alert");
          enemy.setData("alertUntil", this.time.now + alertDelayMs);

          const alertIcon = this.add
            .text(enemy.x, enemy.y - 52, "!", {
              fontFamily: "monospace",
              fontSize: "16px",
              fontStyle: "bold",
              color: "#ff3366",
            })
            .setOrigin(0.5)
            .setDepth(10);
          this.tweens.add({
            targets: alertIcon,
            y: alertIcon.y - 10,
            alpha: 0,
            duration: alertDelayMs,
            onComplete: () => alertIcon.destroy(),
          });
        } else {
          const alertUntil = (enemy.getData("alertUntil") as number) || 0;
          const nextFireAt = (enemy.getData("nextFireAt") as number) || 0;
          const cooldown = isBoss ? Math.max(650, settings.enemyFireCooldown - 400) : settings.enemyFireCooldown;
          if (this.time.now >= alertUntil && this.time.now >= nextFireAt) {
            enemy.setData("nextFireAt", this.time.now + cooldown);
            this.fireEnemyBullet(enemy, dir);
          }
        }
      } else {
        enemy.setData("aiState", "patrol");
        if (minX !== undefined && maxX !== undefined && patrolSpeed !== undefined) {
          if (enemyBody.velocity.x === 0) {
            enemy.setVelocityX(enemy.flipX ? patrolSpeed : -patrolSpeed);
          }
          if (enemy.x <= minX) {
            enemy.setX(minX);
            enemy.setVelocityX(patrolSpeed);
            enemy.setFlipX(true);
          } else if (enemy.x >= maxX) {
            enemy.setX(maxX);
            enemy.setVelocityX(-patrolSpeed);
            enemy.setFlipX(false);
          }
        }
      }

      return true;
    });

    const distance = Math.max(0, Math.floor(this.player.x - 100));
    this.statusText.setText(`LVL ${this.levelIndex + 1}/6  |  ${distance} M  |  KILLS ${this.kills}`);

    if (this.player.y > 600) {
      this.lives = Math.max(0, this.lives - 1);
      if (this.lives <= 0) {
        // Restart on the SAME level and KEEP all occupied permanent powers
        this.scene.restart({
          levelIndex: this.levelIndex,
          difficulty: this.difficulty,
          totalKills: 0,
          powerLevel: this.powerLevel,
          lives: this.maxLives,
          hitsLeft: settings.maxHitsPerLife,
        });
        return;
      }
      this.hitsLeft = settings.maxHitsPerLife;
      this.updateHpHud();
      this.enemyBullets.clear(true, true);
      this.player.setPosition(100, 410);
      this.player.setVelocity(0, 0);
      this.cameras.main.flash(180, 255, 51, 102);
    }
  }
}
