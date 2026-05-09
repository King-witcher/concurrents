
/**
 * Represents a signal that can be awaited. It allows you to create a promise that can be resolved or rejected from outside the promise executor.
 * This is useful for scenarios where you want to wait for an event or condition to occur before proceeding with the execution of your code.
 */
export class Signal {
    private resolve: () => void
    private reject: (e: unknown) => void
    private promise: Promise<void>

    constructor() {
        const { promise, resolve, reject } = Promise.withResolvers<void>()
        this.promise = promise
        this.resolve = resolve
        this.reject = reject
    }

    /**
     * Resolves the signal, allowing any awaiting code to proceed. This method should be called when the event or condition that the signal represents has occurred.
     */
    signal() {
        this.resolve()
    }

    /**
     * Rejects the signal, causing any awaiting code to throw an error. This method should be called when the event or condition that the signal represents has failed.
     */
    fail(e: unknown) {
        this.reject(e)
    }

    /**
     * Waits for the signal to be resolved or rejected. This method returns a promise that resolves when the signal is signaled or rejects if the signal fails.
     */
    async wait() {
        return this.promise
    }
}
