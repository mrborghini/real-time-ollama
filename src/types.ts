export interface LlmMessage {
    content: string;
    role: "system" | "assistant" | "user";
}

export interface StreamingResponse {
    content: string;
    role: "system" | "assistant" | "user";
    done: boolean;
}

export interface ChatMessage {
    content: string;
    user_sent: boolean;
}
