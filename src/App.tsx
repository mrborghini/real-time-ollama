import { useState } from "react";
import Chat from "./Chat";
import "./index.css";
import {
    type LlmMessage,
    type ChatMessage,
    type StreamingResponse
} from "./types";
import useWebSocket from "./hooks/useWebsocket";

export function App() {
    const [input, setInput] = useState<string>("");
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [llmMessages, setLLMMessages] = useState<LlmMessage[]>([
        {
            role: "system",
            content:
                "You are Walter White. You only talk in plain text, so markdown or any special chars."
        }
    ]);

    const { sendMessage } = useWebSocket("/api/chat", (message) => {
        const parsedMessage = JSON.parse(message) as StreamingResponse;

        setMessages((prevMessages) => {
            const updatedMessages = [...prevMessages];
            const lastMessage = updatedMessages[updatedMessages.length - 1];

            if (parsedMessage.done) {
                setLLMMessages((prevLLMMessage) => {
                    const lastUpdated =
                        updatedMessages[updatedMessages.length - 1];
                    if (!lastUpdated) {
                        return prevLLMMessage;
                    }
                    return [
                        ...prevLLMMessage,
                        {
                            content: lastUpdated.content,
                            role: "assistant"
                        }
                    ];
                });
                return updatedMessages;
            }

            if (!lastMessage || lastMessage.user_sent) {
                return [
                    ...updatedMessages,
                    {
                        content: parsedMessage.content,
                        user_sent: false
                    }
                ];
            }

            updatedMessages[updatedMessages.length - 1] = {
                ...lastMessage,
                content: lastMessage.content + parsedMessage.content,
                user_sent: false
            };
            return updatedMessages;
        });
    });

    async function sendNewMessage() {
        if (input === "") {
            return;
        }

        const copy = input;
        setLLMMessages((prevMessages) => {
            prevMessages.push({
                role: "user",
                content: copy
            });
            sendMessage(JSON.stringify(llmMessages));
            return prevMessages;
        });
        setInput("");

        setMessages((prevMessages) => [
            ...prevMessages,
            {
                content: copy,
                user_sent: true
            }
        ]);
    }

    return (
        <div className="flex flex-col items-center h-screen">
            <Chat messages={messages}></Chat>
            <div>
                <input
                    placeholder="Type here"
                    type="text"
                    name="chatbox"
                    id="chatbox"
                    onChange={(e) => setInput(e.target.value)}
                    value={input}
                />
                <button
                    onClick={sendNewMessage}
                    className="bg-green-700 rounded w-20"
                >
                    send
                </button>
            </div>
        </div>
    );
}

export default App;
