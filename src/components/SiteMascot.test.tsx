import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import { readFileSync } from 'node:fs'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { Window } from 'happy-dom'
import userEvent from '@testing-library/user-event'
import SiteMascot from './SiteMascot'

let browser: Window
let root: Root | undefined
let container: HTMLDivElement
let reducedMotion = false
let finePointer = true
let animationCount = 0
const listeners = new Map<string, Set<unknown>>()
const timers = new Set<unknown>()
const globals = new Map<string, PropertyDescriptor | undefined>()

function setGlobal(name: string, value: unknown) {
  globals.set(name, Object.getOwnPropertyDescriptor(globalThis, name))
  Object.defineProperty(globalThis, name, {
    value,
    configurable: true,
    writable: true,
  })
}

beforeEach(() => {
  browser = new Window({ url: 'http://localhost/' })
  reducedMotion = false
  finePointer = true
  animationCount = 0
  listeners.clear()
  timers.clear()
  Object.defineProperty(browser, 'matchMedia', {
    value: (query: string) => ({
      matches: query.includes('prefers-reduced-motion')
        ? reducedMotion
        : finePointer,
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return true
      },
    }),
  })
  const add = browser.addEventListener
  const remove = browser.removeEventListener
  Object.defineProperty(browser, 'addEventListener', {
    value(type: string, listener: unknown, options?: unknown) {
      if (type === 'pointermove' || type === 'scroll') {
        const active = listeners.get(type) ?? new Set<unknown>()
        active.add(listener)
        listeners.set(type, active)
      }
      return Reflect.apply(add, browser, [type, listener, options])
    },
  })
  Object.defineProperty(browser, 'removeEventListener', {
    value(type: string, listener: unknown, options?: unknown) {
      listeners.get(type)?.delete(listener)
      return Reflect.apply(remove, browser, [type, listener, options])
    },
  })
  const schedule = browser.setTimeout
  const cancel = browser.clearTimeout
  Object.defineProperty(browser, 'setTimeout', {
    value(callback: unknown, delay?: number, ...args: unknown[]) {
      const timer = Reflect.apply(schedule, browser, [callback, delay, ...args])
      timers.add(timer)
      return timer
    },
  })
  Object.defineProperty(browser, 'clearTimeout', {
    value(timer: unknown) {
      timers.delete(timer)
      return Reflect.apply(cancel, browser, [timer])
    },
  })
  Object.defineProperty(browser.HTMLElement.prototype, 'animate', {
    value: () => {
      animationCount += 1
    },
    configurable: true,
  })

  const values = {
    window: browser,
    document: browser.document,
    navigator: browser.navigator,
    HTMLElement: browser.HTMLElement,
    HTMLButtonElement: browser.HTMLButtonElement,
    Element: browser.Element,
    Node: browser.Node,
    Event: browser.Event,
    MouseEvent: browser.MouseEvent,
    PointerEvent: browser.PointerEvent,
    KeyboardEvent: browser.KeyboardEvent,
    MutationObserver: browser.MutationObserver,
    getComputedStyle: browser.getComputedStyle.bind(browser),
    IS_REACT_ACT_ENVIRONMENT: true,
  }
  for (const [name, value] of Object.entries(values)) setGlobal(name, value)
  container = document.createElement('div')
  document.body.append(container)
})

afterEach(async () => {
  if (root) act(() => root?.unmount())
  root = undefined
  await browser.happyDOM.abort()
  for (const [name, descriptor] of globals) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor)
    else Reflect.deleteProperty(globalThis, name)
  }
  globals.clear()
})

async function mount() {
  const { createRoot } = await import('react-dom/client')
  root = createRoot(container)
  act(() => {
    root?.render(<SiteMascot />)
  })
  const button = container.querySelector('button')
  assert.ok(button)
  Object.defineProperty(button, 'getBoundingClientRect', {
    value: () => new browser.DOMRect(100, 100, 88, 88),
  })
  const layers = button.querySelectorAll<HTMLSpanElement>(
    'span[style*="background-image"]'
  )
  assert.equal(layers.length, 2)
  return { button, direction: layers[0], reaction: layers[1] }
}

function pointAt(x: number, y: number) {
  browser.dispatchEvent(
    new browser.PointerEvent('pointermove', {
      clientX: x,
      clientY: y,
      pointerType: 'mouse',
    })
  )
}

test('Astro hydrates the mascot instead of leaving a static server-rendered sprite', () => {
  const page = readFileSync(
    new URL('../pages/index.astro', import.meta.url),
    'utf8'
  )
  assert.match(page, /<SiteMascot\b[^>]*\bclient:load(?:\s|\/|>)/s)
})

test('the hydrated mascot follows a fine pointer left, right, and back to center', async () => {
  const { direction } = await mount()
  assert.equal(direction.style.backgroundPosition, '50% 50%')
  act(() => pointAt(600, 144))
  assert.equal(direction.style.backgroundPosition, '100% 50%')
  act(() => pointAt(-300, 144))
  assert.equal(direction.style.backgroundPosition, '0% 50%')
  act(() => pointAt(144, 144))
  assert.equal(direction.style.backgroundPosition, '50% 50%')
})

test('clicking and pressing Enter trigger the same accessible reaction', async () => {
  const { button, direction, reaction } = await mount()
  assert.equal(button.type, 'button')
  assert.equal(button.getAttribute('aria-label'), 'Boop the little Jace')
  act(() => button.click())
  assert.equal(direction.style.opacity, '0')
  assert.equal(reaction.style.opacity, '1')
  assert.equal(animationCount, 1)

  act(() => root?.unmount())
  root = undefined
  const next = await mount()
  const user = userEvent.setup({ document })
  next.button.focus()
  await act(async () => {
    await user.keyboard('{Enter}')
  })
  assert.equal(next.reaction.style.opacity, '1')
  assert.equal(next.direction.style.opacity, '0')
})

test('touch still reacts to a tap without registering hover tracking', async () => {
  finePointer = false
  const { button, reaction } = await mount()
  assert.equal(listeners.get('pointermove')?.size ?? 0, 0)
  act(() => button.click())
  assert.equal(reaction.style.opacity, '1')
})

test('reduced motion keeps reaction feedback without the squash animation', async () => {
  reducedMotion = true
  const { button, reaction } = await mount()
  act(() => button.click())
  assert.equal(reaction.style.opacity, '1')
  assert.equal(animationCount, 0)
})

test('unmount removes pointer listeners and clears pending reaction timers', async () => {
  const { button } = await mount()
  assert.equal(listeners.get('pointermove')?.size, 1)
  assert.equal(listeners.get('scroll')?.size, 1)
  act(() => button.click())
  assert.equal(timers.size, 2)
  act(() => root?.unmount())
  root = undefined
  assert.equal(listeners.get('pointermove')?.size, 0)
  assert.equal(listeners.get('scroll')?.size, 0)
  assert.equal(timers.size, 0)
})
