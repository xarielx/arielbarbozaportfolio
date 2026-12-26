import { type Answer, type Line, ask, commands, sparql, topics } from './answers'
import { penalty, ride, type Side, SIDES } from './games'

const VERBS = ['Climbing the lift hill', 'Boresighting', 'Aligning the ontology', 'Checking VAR', 'Walking the graph']

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const shell = find('shell')
const log = find('log')
const form = find<HTMLFormElement>('prompt')
const input = find<HTMLInputElement>('input')
const menu = find('menu')
const status = find('status')
const mode = find<HTMLButtonElement>('mode')

const moving = () => !matchMedia('(prefers-reduced-motion: reduce)').matches
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, moving() ? ms : 0))

const past: string[] = []
let cursor = 0
let enterprise = false
let verb = 0
let picked = 0
let task: AbortController | null = null

function element(tag: string, className = '', text = '') {
    const node = document.createElement(tag)
    node.className = className
    node.textContent = text
    return node
}

function button(label: string, command: string) {
    const node = element('button', 'run', label) as HTMLButtonElement
    node.type = 'button'
    node.addEventListener('click', () => submit(command))
    return node
}

function draw(line: Line) {
    if (typeof line === 'string') return element('p', 'line', line)
    if ('head' in line) return element('p', 'line head', line.head)
    if ('run' in line) return button(line.label, line.run)
    if ('row' in line) {
        const row = element('p', 'line row')
        row.append(element('span', '', line.row[0]), ' ', element('span', '', line.row[1]))
        return row
    }
    const link = element('a', 'line', line.label) as HTMLAnchorElement
    link.href = line.link
    if (line.link.startsWith('http')) {
        link.target = '_blank'
        link.rel = 'noreferrer'
    }
    return link
}

function follow() {
    log.scrollTop = log.scrollHeight
}

function setMode(on: boolean) {
    enterprise = on
    mode.setAttribute('aria-checked', String(on))
}

async function show(block: HTMLElement, answer: Answer, signal: AbortSignal) {
    if (enterprise && answer.sources.length) {
        for (const source of answer.sources) block.append(element('p', 'trace', `Read ${source}`))
        follow()
        await pause(140)
    }
    for (const line of answer.lines) {
        if (signal.aborted) return void block.append(element('p', 'line soft', 'Interrupted'))
        block.append(draw(line))
        follow()
        await pause(45)
    }
}

async function play(block: HTMLElement, name: string, argument: string, signal: AbortSignal) {
    const screen = element('pre', 'screen')
    if (name === '/coaster') {
        screen.setAttribute('role', 'img')
        screen.setAttribute('aria-label', 'A train rides a roller coaster drawn in text')
        block.append(screen)
        const pending = ride(screen, moving(), signal)
        follow()
        block.append(element('p', 'line', await pending), button('Ride again', '/coaster'))
        return
    }
    if (!SIDES.includes(argument as Side)) {
        block.append(element('p', 'line', 'Pick your corner.'))
    } else {
        const { picture, result } = penalty(argument as Side)
        screen.textContent = picture
        screen.setAttribute('aria-hidden', 'true')
        block.append(screen, element('p', 'line head', result))
    }
    const row = element('div', 'choices')
    row.append(...SIDES.map((side) => button(side, `/penalty ${side}`)))
    block.append(row)
}

async function submit(raw: string) {
    const text = raw.trim()
    if (!text) return
    task?.abort()
    const current = new AbortController()
    task = current
    const { signal } = current
    input.value = ''
    closeMenu()
    if (past.at(-1) !== text) past.push(text)
    cursor = past.length

    const [name, ...rest] = text.split(/\s+/)
    const command = name.toLowerCase()
    const argument = rest.join(' ')
    if (command === '/clear') {
        log.querySelectorAll('.turn').forEach((turn) => turn.remove())
        task = null
        return
    }

    const turn = element('div', 'turn')
    const block = element('div', 'answer')
    turn.append(element('p', 'asked', text), block)
    log.append(turn)
    follow()

    status.textContent = `${VERBS[verb++ % VERBS.length]}. Esc to stop`
    shell.dataset.busy = 'true'
    await pause(220)

    if (!signal.aborted) {
        if (command === '/enterprise') {
            setMode(!enterprise)
            const note = enterprise
                ? 'Enterprise mode is on. Each answer lists the records it read, because a claim without a source is a guess.'
                : 'Enterprise mode is off.'
            await show(block, { lines: [note], sources: [] }, signal)
        } else if (command === '/sparql' || /^select\b/i.test(text)) {
            await show(block, sparql(command === '/sparql' ? argument : text), signal)
        } else if (command === '/coaster' || command === '/penalty') {
            await play(block, command, argument.toLowerCase(), signal)
        } else if (command.startsWith('/') && command !== '/help' && !Object.hasOwn(topics, command.slice(1))) {
            await show(block, { lines: [`There is no ${name} command. Type / to see the list.`], sources: [] }, signal)
        } else if (command === '/help') {
            const lines = commands.map((item): Line => ({ row: [item.name, item.hint] }))
            await show(block, { lines, sources: [] }, signal)
        } else {
            await show(block, command.startsWith('/') ? topics[command.slice(1)]() : ask(text), signal)
        }
    }
    follow()
    if (task !== current) return
    task = null
    status.textContent = ''
    shell.dataset.busy = 'false'
}

const options = () => [...menu.querySelectorAll<HTMLElement>('[role=option]')]

function closeMenu() {
    menu.hidden = true
    input.setAttribute('aria-expanded', 'false')
    input.removeAttribute('aria-activedescendant')
}

function highlight(index: number) {
    const all = options()
    picked = (index + all.length) % all.length
    all.forEach((option, i) => option.setAttribute('aria-selected', String(i === picked)))
    input.setAttribute('aria-activedescendant', all[picked].id)
    all[picked].scrollIntoView({ block: 'nearest' })
}

function updateMenu() {
    const text = input.value
    const found = /^\/\w*$/.test(text) ? commands.filter((item) => item.name.startsWith(text.toLowerCase())) : []
    if (!found.length) return closeMenu()
    menu.replaceChildren(
        ...found.map((item) => {
            const option = element('div', 'option')
            option.id = `option-${item.name.slice(1)}`
            option.role = 'option'
            option.append(element('b', '', item.name), ' ', element('span', '', item.hint))
            option.addEventListener('pointerdown', (event) => event.preventDefault())
            option.addEventListener('click', () => {
                submit(item.name)
                input.focus()
            })
            return option
        }),
    )
    menu.hidden = false
    input.setAttribute('aria-expanded', 'true')
    highlight(0)
}

form.addEventListener('submit', (event) => {
    event.preventDefault()
    const choice = menu.hidden ? input.value : (options()[picked]?.querySelector('b')?.textContent ?? input.value)
    submit(choice)
})
input.addEventListener('input', updateMenu)
input.addEventListener('blur', closeMenu)
input.addEventListener('keydown', (event) => {
    const { key } = event
    if (key === 'Escape') {
        if (menu.hidden) task?.abort()
        else closeMenu()
    } else if (!menu.hidden && (key === 'ArrowDown' || key === 'ArrowUp')) {
        event.preventDefault()
        highlight(picked + (key === 'ArrowDown' ? 1 : -1))
    } else if (!menu.hidden && key === 'Tab') {
        event.preventDefault()
        input.value = `${options()[picked].querySelector('b')?.textContent} `
        closeMenu()
    } else if (key === 'ArrowUp' && past.length) {
        event.preventDefault()
        cursor = Math.max(0, cursor - 1)
        input.value = past[cursor]
    } else if (key === 'ArrowDown' && past.length) {
        cursor = Math.min(past.length, cursor + 1)
        input.value = past[cursor] ?? ''
    }
})

mode.addEventListener('click', () => submit('/enterprise'))
document.querySelectorAll<HTMLElement>('[data-run]').forEach((node) => {
    node.addEventListener('click', () => submit(node.dataset.run ?? ''))
})

// Typing anywhere goes to the prompt, as in a real terminal.
addEventListener('keydown', (event) => {
    const free = event.target === document.body && !event.metaKey && !event.ctrlKey && !event.altKey
    if (free && scrollY < innerHeight / 2 && event.key.length === 1 && event.key !== ' ') input.focus()
})
