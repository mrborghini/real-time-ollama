import { useRef, useEffect } from "react";
import ChatMessageElement from "./ChatMessageElement";
import type { ChatMessage } from "./types";

interface Props {
    messages: ChatMessage[];
}

export default function Chat({ messages }: Props) {
    const bottomRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex flex-col w-700 space-y-2 divide-y divide-gray-300 max-w-xl mx-auto p-4 overflow-y-auto h-full">
            {messages.map((m, i) => (
                <ChatMessageElement key={i} message={m} />
            ))}
            <div ref={bottomRef} />
        </div>
    );
}
