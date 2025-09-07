import type { EffectFunction, ISignal } from '@/types'

// Global state for dependency tracking
let currentEffect: EffectFunction | null = null

export class Signal<T> implements ISignal<T> {
  private value: T
  private subscribers = new Set<EffectFunction>()

  constructor(initialValue: T) {
    this.value = initialValue
  }

  get(): T {
    if (currentEffect) {
      this.subscribers.add(currentEffect)
    }

    return this.value
  }

  set(newValue: T): void {
    if (this.value !== newValue) {
      this.value = newValue
      this.notifySubscribers()
    }
  }

  private notifySubscribers(): void {
    this.subscribers.forEach((effect) => effect())
  }

  peek(): T {
    return this.value
  }

  dispose(): void {
    this.subscribers.clear()
  }
}

export function signal<T>(value: T): Signal<T> {
  return new Signal(value)
}

// Internal tracking function - for the effect system
export function setTrackingContext(effect: EffectFunction | null): void {
  currentEffect = effect
}

// Export for the effect system
export function getCurrentEffect(): EffectFunction | null {
  return currentEffect
}
