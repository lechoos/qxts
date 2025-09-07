import { describe, it, expect, beforeEach } from 'vitest'

import { signal } from '@/core/signal'

describe('Signal', () => {
  describe('Basic Functionality', () => {
    it('should create a signal with initial value', () => {
      const count = signal(5)
      expect(count.get()).toBe(5)
    })

    it('should update value with set()', () => {
      const count = signal(0)
      count.set(10)
      expect(count.get()).toBe(10)
    })

    it('should not notify subscribers if value is unchanged', () => {
      const count = signal(0)
      let callCount = 0
      const mockEffect = () => callCount++
      ;(count as any).subscribers.add(mockEffect)

      count.set(0)
      expect(callCount).toBe(0)
    })

    it('should notify subscribers on value change', () => {
      const count = signal(0)
      let callCount = 0

      const mockEffect = () => callCount++
      ;(count as any).subscribers.add(mockEffect)

      count.set(1)
      expect(callCount).toBe(1)

      count.set(2)
      expect(callCount).toBe(2)
    })
  })

  describe('peek() method', () => {
    it('should return the current value without tracking', () => {
      const count = signal(42)
      expect(count.peek()).toBe(42)

      expect((count as any).subscribers.size).toBe(0)
    })
  })

  describe('dispose() method', () => {
    it('should clear all subscribers', () => {
      const count = signal(0)

      const mockEffect1 = () => {}
      const mockEffect2 = () => {}

      ;(count as any).subscribers.add(mockEffect1)
      ;(count as any).subscribers.add(mockEffect2)

      expect((count as any).subscribers.size).toBe(2)

      count.dispose()
      expect((count as any).subscribers.size).toBe(0)
    })
  })

  describe('Type safety', () => {
    it('should work with different types', () => {
      const stringSignal = signal('hello')
      const numberSignal = signal(42)
      const booleanSignal = signal(true)
      const objectSignal = signal({ name: 'test' })

      expect(stringSignal.get()).toBe('hello')
      expect(numberSignal.get()).toBe(42)
      expect(booleanSignal.get()).toBe(true)
      expect(objectSignal.get()).toEqual({ name: 'test' })
    })

    it('should maintain type safety with set()', () => {
      const count = signal(0)

      count.set(42) // Should work
      expect(count.get()).toBe(42)

      // TypeScript prevents this:
      // count.set('string')
    })

    it('should enforce strict typing', () => {
      const numberSignal = signal(100)
      const stringSignal = signal('hello')

      // These should work
      numberSignal.set(200)
      stringSignal.set('world')

      expect(numberSignal.get()).toBe(200)
      expect(stringSignal.get()).toBe('world')

      // Test union types
      const unionSignal = signal<string | number>('start')
      unionSignal.set(42) // Should work
      unionSignal.set('end') // Should work
      expect(unionSignal.get()).toBe('end')
    })

    it('should work with complex types', () => {
      interface User {
        name: string
        age: number
      }

      const userSignal = signal<User>({ name: 'Jan', age: 25 })

      userSignal.set({ name: 'Piotr', age: 30 })
      expect(userSignal.get()).toEqual({ name: 'Piotr', age: 30 })

      // Array signal
      const arraySignal = signal<number[]>([1, 2, 3])
      arraySignal.set([4, 5, 6])
      expect(arraySignal.get()).toEqual([4, 5, 6])
    })
  })

  describe('Edge Cases', () => {
    it('should handle undefined and null values', () => {
      const undefinedSignal = signal<string | undefined>(undefined)
      const nullSignal = signal<string | null>(null)

      expect(undefinedSignal.get()).toBeUndefined()
      expect(nullSignal.get()).toBeNull()

      undefinedSignal.set('defined')
      nullSignal.set('not null')

      expect(undefinedSignal.get()).toBe('defined')
      expect(nullSignal.get()).toBe('not null')
    })

    it('should handle object references correctly', () => {
      const obj = { a: 1 }
      const obj2 = { a: 1 }
      const objectSignal = signal(obj)

      let callCount = 0
      const mockEffect = () => callCount++
      ;(objectSignal as any).subscribers.add(mockEffect)

      // Different reference, should notify
      objectSignal.set(obj2)
      expect(callCount).toBe(1)

      // Same reference, should not notify
      objectSignal.set(obj2)
      expect(callCount).toBe(1)
    })
  })
})
