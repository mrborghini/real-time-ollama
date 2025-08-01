import type { LlmMessage, StreamingResponse } from "./types";

export default abstract class LLM {
    public abstract complete(
        messages: LlmMessage[],
        temperature?: number,
        format?: Record<string, unknown> | null,
        callback?: (data: StreamingResponse) => void
    ): Promise<void>;
}
