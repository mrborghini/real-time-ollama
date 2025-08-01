import type { ChatMessage } from "./types";

interface Props {
    message: ChatMessage;
}

export default function ChatMessageElement({ message }: Props) {
    const baseStyle = "bg-blue-500 text-white px-4 py-2 rounded max-w-xs";

    if (message.user_sent) {
        return (
            <p className={`${baseStyle} ml-auto text-right`}>
                {message.content}
            </p>
        );
    }

    return (
        <p className={`${baseStyle} mr-auto text-left`}>{message.content}</p>
    );
}
