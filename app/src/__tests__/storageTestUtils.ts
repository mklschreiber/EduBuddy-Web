/*
 * In-memory `localStorage` for the EDU-81 tests. jsdom's storage is not available on every Node
 * version (Node ≥ 25 shadows it with its own experimental `localStorage`, which is undefined
 * without `--localstorage-file`), so the tests install this one with `vi.stubGlobal` and behave
 * the same locally and in CI (Node 20).
 */
import { vi } from 'vitest'

export class MemoryStorage implements Storage {
  private readonly items = new Map<string, string>()

  get length(): number {
    return this.items.size
  }

  clear(): void {
    this.items.clear()
  }

  getItem(key: string): string | null {
    return this.items.get(key) ?? null
  }

  key(index: number): string | null {
    return [...this.items.keys()][index] ?? null
  }

  removeItem(key: string): void {
    this.items.delete(key)
  }

  setItem(key: string, value: string): void {
    this.items.set(key, String(value))
  }
}

/** Replaces `window.localStorage` with a fresh, empty in-memory storage and returns it. */
export function installMemoryStorage(): MemoryStorage {
  const storage = new MemoryStorage()
  vi.stubGlobal('localStorage', storage)
  return storage
}
