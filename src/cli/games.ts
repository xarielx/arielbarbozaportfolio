const WIDTH = 60
const HEIGHT = 13
const CAR = '█'

/** Track height at each column: a station, a lift hill, then smaller hills. */
const track = Array.from({ length: WIDTH }, (_, x) => {
    if (x < 5) return 1
    if (x < 19) return 1 + ((x - 5) / 14) * 10.5
    if (x > 55) return 1
    const t = (x - 19) / 37
    return Math.max(1, 1 + (10.5 * (1 - t * 0.55) * (1 + Math.cos(t * Math.PI * 6))) / 2 - (t > 0.97 ? 1 : 0))
})

const at = (x: number) => {
    const i = Math.min(WIDTH - 2, Math.max(0, Math.floor(x)))
    return track[i] + (track[i + 1] - track[i]) * (x - i)
}

function frame(position: number, train: boolean) {
    const grid = Array.from({ length: HEIGHT }, () => Array<string>(WIDTH).fill(' '))
    track.forEach((h, x) => {
        const top = HEIGHT - 1 - Math.round(h)
        const slope = at(x + 0.5) - at(x - 0.5)
        grid[top][x] = slope > 0.45 ? '/' : slope < -0.45 ? '\\' : '_'
        for (let y = top + 1; y < HEIGHT; y++) if (x % 4 === 0) grid[y][x] = '|'
    })
    if (train) {
        for (let car = 0; car < 4; car++) {
            const x = Math.round(position - car)
            if (x >= 0 && x < WIDTH) grid[HEIGHT - 1 - Math.round(at(x))][x] = CAR
        }
    }
    return grid.map((row) => row.join('').trimEnd()).join('\n')
}

/** Ride the track. The chain pulls the train up, then gravity does the work. */
export function ride(screen: HTMLElement, moving: boolean, signal: AbortSignal): Promise<string> {
    const drop = track[19] - 1
    if (!moving) {
        screen.textContent = frame(19, true)
        return Promise.resolve('Motion is off, so the train waits at the top. Best view in the park.')
    }
    return new Promise((resolve) => {
        let position = 3
        screen.textContent = frame(position, true)
        let last = performance.now()
        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05)
            last = now
            const fallen = track[19] - at(position)
            const speed = position < 19.5 ? 9 : 5 + Math.sqrt(Math.max(0, fallen)) * 7
            position += speed * dt
            screen.textContent = frame(position, true)
            if (signal.aborted) return resolve('Emergency stop. Please remain seated.')
            if (position < WIDTH - 1) return requestAnimationFrame(tick)
            resolve(`Three hills, ${drop.toFixed(1)} rows of drop, hands up the whole way. Again?`)
        }
        requestAnimationFrame(tick)
    })
}

export const SIDES = ['left', 'center', 'right'] as const
export type Side = (typeof SIDES)[number]

export function penalty(shot: Side): { picture: string; result: string } {
    const dive = SIDES[Math.floor(Math.random() * 3)]
    const goal = shot !== dive
    const column = { left: 6, center: 18, right: 30 }
    const row = (marks: [number, string][]) => {
        const cells = Array<string>(37).fill(' ')
        cells[0] = cells[36] = '|'
        for (const [x, text] of marks) for (let i = 0; i < text.length; i++) cells[x + i - 1] = text[i]
        return cells.join('')
    }
    const keeper = { left: '\\o_', center: '\\o/', right: '_o/' }[dive]
    const picture = [
        ` ${'_'.repeat(35)}`,
        row([]),
        row(goal ? [[column[shot], ' ● ']] : []),
        row([[column[dive], keeper]]),
        row([[column[dive], goal ? ' | ' : ' ● ']]),
        row([[column[dive], '/ \\']]),
    ].join('\n')
    return {
        picture,
        result: goal ? `GOOOL. You went ${shot}, the keeper went ${dive}.` : `Saved. The keeper read ${dive} all the way.`,
    }
}
