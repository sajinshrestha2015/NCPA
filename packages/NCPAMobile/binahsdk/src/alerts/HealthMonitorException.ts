
export class HealthMonitorException extends Error {
    constructor(readonly domain: string, readonly code: number) {
        super("");
    }
}
