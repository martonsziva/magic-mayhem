import { describe, it, expect } from "vitest";
import * as ex from "excalibur";
import { GamePath } from "../../src/utility/pathManager";

describe("GamePath", () => {
  const path = new GamePath([ex.vec(0, 0), ex.vec(100, 0), ex.vec(100, 50)]);

  it("computes segment and total lengths", () => {
    expect(path.segmentLengths).toEqual([100, 50]);
    expect(path.totalLength).toBe(150);
  });

  it("starts at the first waypoint", () => {
    expect(path.start.x).toBe(0);
    expect(path.start.y).toBe(0);
  });

  it("detects positions on and off the path", () => {
    expect(path.isPositionOnPath(ex.vec(50, 10), 50)).toBe(true);
    expect(path.isPositionOnPath(ex.vec(50, 40), 50)).toBe(false);
    expect(path.isPositionOnPath(ex.vec(110, 25), 50)).toBe(true);
  });

  it("is not affected by later changes to the input array", () => {
    const points = [ex.vec(0, 0), ex.vec(10, 0)];
    const p = new GamePath(points);
    points[0].x = 999;
    expect(p.start.x).toBe(0);
  });
});
