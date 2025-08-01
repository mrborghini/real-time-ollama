import type LLM from "./llm";
import Ollama from "./ollama";
import type { LlmMessage } from "./types";
import { jsonResponse } from "./utils";
import index from "./index.html";

const llm: LLM = new Ollama();

function parseMessages(message: string): LlmMessage[] {
    try {
        return JSON.parse(message);
    } catch {
        return [
            {
                content: message,
                role: "user"
            }
        ];
    }
}

Bun.serve({
    port: 3000,
    routes: {
        "/*": index,
        "/api/chat": (req, server) => {
            if (server.upgrade(req)) return;
            return jsonResponse({ message: "not found" }, 404);
        }
    },
    websocket: {
        message: async (
            ws: Bun.ServerWebSocket<unknown>,
            message: string
        ): Promise<void> => {
            await llm.complete(parseMessages(message), 0.7, null, (data) => {
                ws.send(JSON.stringify(data));
            });
        }
    }
});
