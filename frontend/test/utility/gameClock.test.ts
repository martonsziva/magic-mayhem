import { describe, it, expect, vi } from "vitest";
import { GameClock } from "../../src/utility/gameClock";

describe("GameClock", () => {
  it("starts at zero and advances only when ticked", () => {
    const clock = new GameClock();
    expect(clock.now).toBe(0);

    clock.tick(16);
    clock.tick(16);
    expect(clock.now).toBe(32);
  });

  it("runs scheduled callbacks once their time is reached", () => {
    const clock = new GameClock();
    const callback = vi.fn();

    clock.schedule(100, callback);
    clock.tick(99);
    expect(callback).not.toHaveBeenCalled();

    clock.tick(1);
    expect(callback).toHaveBeenCalledTimes(1);

    clock.tick(1000);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("runs a zero-delay callback on the next tick, not immediately", () => {
    const clock = new GameClock();
    const callback = vi.fn();

    clock.schedule(0, callback);
    expect(callback).not.toHaveBeenCalled();

    clock.tick(16);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("runs due callbacks in order and lets them schedule new ones", () => {
    const clock = new GameClock();
    const order: string[] = [];

    clock.schedule(50, () => order.push("b"));
    clock.schedule(10, () => {
      order.push("a");
      clock.schedule(10, () => order.push("c"));
    });

    clock.tick(60);
    expect(order).toEqual(["a", "b"]);

    // "c" was scheduled when "a" ran (at time 60), so it is due at 70
    clock.tick(9);
    expect(order).toEqual(["a", "b"]);
    clock.tick(1);
    expect(order).toEqual(["a", "b", "c"]);
  });

  it("does not run anything while not ticked (paused)", () => {
    const clock = new GameClock();
    const callback = vi.fn();

    clock.schedule(100, callback);
    vi.advanceTimersByTime(10_000); // real time passing does not matter
    expect(callback).not.toHaveBeenCalled();
  });

  it("clear drops pending callbacks", () => {
    const clock = new GameClock();
    const callback = vi.fn();

    clock.schedule(10, callback);
    clock.clear();
    clock.tick(100);
    expect(callback).not.toHaveBeenCalled();
  });
});
