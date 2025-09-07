import { beforeEach, afterEach } from 'vitest'

// Global test setup for QxTS framework tests
beforeEach(() => {
  // Clean DOM before each test
  document.body.innerHTML = ''

  // Clear document head (in case tests add styles/scripts)
  const head = document.head
  const addedElements = head.querySelectorAll('[data-test-added]')
  addedElements.forEach((el) => el.remove())

  // Reset any global QxTS state if needed
  if (typeof window !== 'undefined') {
    // Clear any global framework state
    // This will be useful later when we have global stores, etc.
  }
})

afterEach(() => {
  // Cleanup after each test
  document.body.innerHTML = ''

  // Clear any pending timers, event listeners, etc.
  // Important for framework tests to avoid memory leaks
})

// Mock DOM APIs that might not be available in jsdom

Object.defineProperty(window, 'requestAnimationFrame', {
  writable: true,
  value: (callback: FrameRequestCallback) => {
    return setTimeout(callback, 16) // Approximate 60fps
  },
})

Object.defineProperty(window, 'cancelAnimationFrame', {
  writable: true,
  value: (id: number) => {
    clearTimeout(id)
  },
})

// Global test utilities that will be useful for framework testing
declare global {
  namespace Vi {
    interface JestAssertion<T = any> {
      // We can add custom matchers here later
      // e.g. toBeReactive(), toHaveRendered(), etc.
    }
  }
}

export {}
