import type { SessionState } from "../session-info/SessionState";
export declare class Session {
    start(measurementDuration: number): Promise<void>;
    stop(): Promise<void>;
    terminate(): Promise<void>;
    getSessionState(): SessionState;
}
//# sourceMappingURL=Session.d.ts.map