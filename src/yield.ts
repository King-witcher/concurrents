const scheduleImmediate: (callback: () => void) => void =
    typeof setImmediate === 'function' ? setImmediate : (callback) => setTimeout(callback, 0)

export async function yieldExecution(): Promise<void> {
    return new Promise((resolve) => scheduleImmediate(resolve))
}
