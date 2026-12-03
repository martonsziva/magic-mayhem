// Game-time clock owned by the GameScene.
// It only advances while the scene is updating, so it freezes when the game is paused
// and follows engine.timescale. 
export class GameClock {
    private time: number = 0;
    private scheduled: { at: number; callback: () => void }[] = [];

    // milliseconds of game time since the scene started
    public get now(): number {
        return this.time;
    }

    // advance the clock and run every scheduled callback that became due
    public tick(elapsedMs: number): void {
        this.time += elapsedMs;
        if (this.scheduled.length === 0) return;

        const due = this.scheduled.filter(task => task.at <= this.time);
        if (due.length === 0) return;

        // remove due tasks first, so callbacks can safely schedule new ones
        this.scheduled = this.scheduled.filter(task => task.at > this.time);
        due.sort((a, b) => a.at - b.at).forEach(task => task.callback());
    }

    // like setTimeout, but in game time (runs on a later tick, even with 0 delay)
    public schedule(delayMs: number, callback: () => void): void {
        this.scheduled.push({ at: this.time + delayMs, callback });
    }

    // drop all pending scheduled callbacks
    public clear(): void {
        this.scheduled = [];
    }
}
