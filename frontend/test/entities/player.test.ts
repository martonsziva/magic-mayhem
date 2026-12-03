import { describe, it, expect, beforeEach, vi, Mock } from "vitest";
import * as ex from "excalibur";
import { Player } from "../../src/entities/player";
import { GameScene } from "../../src/scenes/gameScene";
import { Enemy } from "../../src/entities/enemies/enemy";
import { MainConfig } from "../../src/config/mainConfig";
import { GameClock } from "../../src/utility/gameClock";

// create unit tests for Player class
describe("Player", () => {
  let player: Player;
  let mockGameScene: GameScene;
  let mockEngine: ex.Engine;

  beforeEach(() => {
    mockGameScene = {
      add: vi.fn(),
      getEnemies: vi.fn(() => []),
      isOnPath: vi.fn(() => false),
      clock: new GameClock(),
    } as any;

    mockEngine = {
      add: vi.fn(),
      input: {
        keyboard: {
          getKeys: vi.fn(() => []),
        },
      },
    } as any;

    player = new Player(mockGameScene);
    player.onInitialize(mockEngine);

    vi.clearAllMocks();
    mockEngine.add = vi.fn();
  });

  // tests for initialization
  describe("Initialization", () => {
    it("should initialize with correct starting values", () => {
      expect(player.getGems()).toBe(MainConfig.STARTING_GEMS);
      expect(player.getHitPoints()).toBe(MainConfig.STARTING_HEALTH);
    });

    it("should be positioned at center of screen", () => {
      expect(player.pos.x).toBe(MainConfig.SCREEN_WIDTH / 2);
      expect(player.pos.y).toBe(MainConfig.SCREEN_HEIGHT / 2);
    });

    it("should have correct dimensions", () => {
      expect(player.width).toBe(70);
      expect(player.height).toBe(70);
    });
  });

  // tests for resource management
  describe("Resource Management", () => {
    it("should update gems correctly", () => {
      player.setGems(100);
      expect(player.getGems()).toBe(100);
    });

    it("should update hit points correctly", () => {
      player.setHitPoints(50);
      expect(player.getHitPoints()).toBe(50);
    });

    it("should allow setting gems to zero", () => {
      player.setGems(0);
      expect(player.getGems()).toBe(0);
    });

    it("should update gems to any positive value", () => {
      player.setGems(999);
      expect(player.getGems()).toBe(999);
    });
  });

  // tests for movement
  describe("Movement", () => {
    it("should move up when W key is pressed", () => {
      const keys = [ex.Keys.W];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.y).toBeLessThan(0);
      expect(player.vel.x).toBe(0);
    });

    it("should move down when S key is pressed", () => {
      const keys = [ex.Keys.S];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.y).toBeGreaterThan(0);
      expect(player.vel.x).toBe(0);
    });

    it("should move left when A key is pressed", () => {
      const keys = [ex.Keys.A];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.x).toBeLessThan(0);
      expect(player.vel.y).toBe(0);
    });

    it("should move right when D key is pressed", () => {
      const keys = [ex.Keys.D];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.x).toBeGreaterThan(0);
      expect(player.vel.y).toBe(0);
    });

    it("should move diagonally when two keys are pressed", () => {
      const keys = [ex.Keys.W, ex.Keys.D];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.x).toBeGreaterThan(0);
      expect(player.vel.y).toBeLessThan(0);
    });

    it("should normalize diagonal movement to maintain consistent speed", () => {
      const keys = [ex.Keys.W, ex.Keys.D];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);

      player.onPreUpdate(mockEngine, 16);

      const magnitude = Math.sqrt(player.vel.x ** 2 + player.vel.y ** 2);
      expect(magnitude).toBeCloseTo(350, 0);
    });

    it("should not move when no keys are pressed", () => {
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue([]);

      player.onPreUpdate(mockEngine, 16);

      expect(player.vel.x).toBe(0);
      expect(player.vel.y).toBe(0);
    });

    it("should stay within left screen boundary", () => {
      player.pos.x = -100;
      player.pos.y = MainConfig.SCREEN_HEIGHT / 2;

      player.onPreUpdate(mockEngine, 16);

      expect(player.pos.x).toBeGreaterThanOrEqual(35);
    });

    it("should stay within right screen boundary", () => {
      player.pos.x = MainConfig.SCREEN_WIDTH + 100;
      player.pos.y = MainConfig.SCREEN_HEIGHT / 2;

      player.onPreUpdate(mockEngine, 16);

      expect(player.pos.x).toBeLessThanOrEqual(MainConfig.SCREEN_WIDTH - 35);
    });

    it("should stay within top screen boundary", () => {
      player.pos.x = MainConfig.SCREEN_WIDTH / 2;
      player.pos.y = -100;

      player.onPreUpdate(mockEngine, 16);

      expect(player.pos.y).toBeGreaterThanOrEqual(35);
    });

    it("should stay within bottom screen boundary", () => {
      player.pos.x = MainConfig.SCREEN_WIDTH / 2;
      player.pos.y = MainConfig.SCREEN_HEIGHT + 100;

      player.onPreUpdate(mockEngine, 16);

      expect(player.pos.y).toBeLessThanOrEqual(MainConfig.SCREEN_HEIGHT - 35);
    });
  });

  // test for correct turret placement
  describe("Turret Placement", () => {
    it("should not place turret without enough gems", () => {
      player.setGems(5);
      vi.setSystemTime(0);

      const keys = [ex.Keys.Digit2, ex.Keys.E];
      (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue(keys);
      player.onPreUpdate(mockEngine, 16);

      expect(mockGameScene.add).not.toHaveBeenCalled();
      expect(player.getGems()).toBe(5);
    });

    it("should switch to different turret types", () => {
      player.setGems(500);
      vi.setSystemTime(0);

      const slots = [
        ex.Keys.Digit2,
        ex.Keys.Digit3,
        ex.Keys.Digit4,
        ex.Keys.Digit5,
      ];

      slots.forEach((slot) => {
        (mockEngine.input.keyboard.getKeys as Mock).mockReturnValue([slot]);
        expect(() => player.onPreUpdate(mockEngine, 16)).not.toThrow();
      });
    });
  });

  // tests for shooting mechanics
  describe("Combat", () => {
    it("should not shoot enemies out of range", () => {
      const mockEnemy = {
        pos: ex.vec(player.pos.x + 500, player.pos.y), // Outside 300 radius
      } as Enemy;

      (mockGameScene.getEnemies as Mock).mockReturnValue([mockEnemy]);
      vi.setSystemTime(0);

      player.onPreUpdate(mockEngine, 16);
      vi.advanceTimersByTime(1000);
      player.onPreUpdate(mockEngine, 16);

      expect(mockGameScene.add).not.toHaveBeenCalled();
    });

    it("should not shoot when no enemies are present", () => {
      (mockGameScene.getEnemies as Mock).mockReturnValue([]);
      vi.setSystemTime(0);

      player.onPreUpdate(mockEngine, 16);
      vi.advanceTimersByTime(1000);
      player.onPreUpdate(mockEngine, 16);

      expect(mockGameScene.add).not.toHaveBeenCalled();
    });
  });
});
