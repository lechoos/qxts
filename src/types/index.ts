// Core reactive types
export type EffectFunction = () => void
export type CleanupFunction = () => void
export type ComputedFunction<T> = () => T

// Signal related types
export interface ISignal<T> {
  get(): T
  set(value: T): void
  peek(): T
  dispose(): void
}

// Effect related types

export interface IEffect {
  run(): void
  dispose(): void
  onCleanup(cleanupFn: CleanupFunction): void
}

// Template/DOM types (for later)
export interface ComponentProps {
  [key: string]: unknown
}

export type ComponentFunction<T extends ComponentProps = {}> = (
  props: T
) => string

// Event types (for later)
export interface EventHandler<T = unknown> {
  (event: T): void
}

// Store types (for later)
export interface StoreState {
  [key: string]: unknown
}
