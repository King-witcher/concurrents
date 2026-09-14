import { describe, expect, it } from 'vitest'
import { yieldExecution } from './yield'

describe(yieldExecution, () => {
    it('allows pending immediate callbacks to run before continuing', async () => {
        const order: string[] = []

        setImmediate(() => order.push('immediate'))

        order.push('before')
        await yieldExecution()
        order.push('after')

        expect(order).toEqual(['before', 'immediate', 'after'])
    })

    it('allows multiple pending callbacks to run in order', async () => {
        const order: number[] = []

        setImmediate(() => order.push(1))
        setImmediate(() => order.push(2))
        setImmediate(() => order.push(3))

        await yieldExecution()

        expect(order).toEqual([1, 2, 3])
    })

    it('runs pending microtask chains before continuing', async () => {
        let done = false
        Promise.resolve()
            .then(() => Promise.resolve())
            .then(() => Promise.resolve())
            .then(() => {
                done = true
            })

        await yieldExecution()

        expect(done).toBe(true)
    })

    it('does not run callbacks scheduled after the yield', async () => {
        const order: string[] = []

        await yieldExecution()
        setImmediate(() => order.push('late'))

        expect(order).toEqual([])
    })

    it('is not throttled by timer resolution', async () => {
        // setTimeout(0) takes at least 1ms per call, so 2000 yields would take 2s or more
        const start = performance.now()
        for (let i = 0; i < 2000; i++) await yieldExecution()
        expect(performance.now() - start).toBeLessThan(1000)
    })
})
