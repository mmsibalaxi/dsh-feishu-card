/** Keep live trace bounded (~10 MiB total across active + 1 rotated file). */
export declare const MAX_TRACE_BYTES: number;
/**
 * Append one JSONL trace line, rotating `targetFile` to `${targetFile}.1`
 * once appending `line` would exceed `maxBytes`.
 */
export declare function appendTraceLine(targetFile: string, line: string, maxBytes?: number): void;
/** Record one event. `data` must be JSON-serializable (strings/numbers/bools). */
export declare function trace(event: string, data?: Record<string, unknown>): void;
/** The trace file path, so a doctor command can print it. */
export declare function tracePath(): string;
/** Truncate the trace (used by tests and by /doctor). */
export declare function resetTrace(): void;
