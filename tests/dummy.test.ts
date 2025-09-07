import { it, describe, expect } from 'vitest'

describe('Dummy Test Suite', () => {
  it('should work', () => {
    expect(1 + 1).toBe(2)
  })

  it('should have clean DOM', () => {
    expect(document.body.innerHTML).toBe('')
  })
})
