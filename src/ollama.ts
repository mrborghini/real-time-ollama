import LLM from "./llm";
import type { LlmMessage, StreamingResponse } from "./types";

const OLLAMA_URL = Bun.env.OLLAMA_URL;
const OLLAMA_MODEL = Bun.env.OLLAMA_MODEL;

interface OllamaOptions {
    temperature?: number;
}

interface OllamaStreamingResponse {
    message: LlmMessage;
    done: boolean;
}

interface OllamaBody {
    model: string;
    messages: LlmMessage[];
    stream: boolean;
    format?: Record<string, unknown> | null;
    options?: OllamaOptions;
}

export default class Ollama extends LLM {
    public override async complete(
        messages: LlmMessage[],
        temperature: number = 0.7,
        format?: Record<string, unknown> | null,
        callback?: (data: StreamingResponse) => void
    ): Promise<void> {
        if (!OLLAMA_URL) {
            throw new Error("OLLAMA_URL not set in .env");
        }
        if (!OLLAMA_MODEL) {
            throw new Error("OLLAMA_MODEL not set in .env");
        }

        const body: OllamaBody = {
            model: OLLAMA_MODEL,
            messages: messages,
            stream: true,
            format: format,
            options: {
                temperature: temperature
            }
        };

        const response = await fetch(`${OLLAMA_URL}/api/chat`, {
            method: "POST",
            body: JSON.stringify(body)
        });
        if (!response.body) {
            throw new Error("ReadableStream not supported in response");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let { value, done } = await reader.read();

        while (!done) {
            const chunk = decoder.decode(value, { stream: true });

            const parsedChunk = JSON.parse(chunk) as OllamaStreamingResponse;
            if (callback) {
                callback({
                    content: parsedChunk.message.content,
                    role: parsedChunk.message.role,
                    done: parsedChunk.done
                });
            }

            ({ value, done } = await reader.read());
        }
    }
}
