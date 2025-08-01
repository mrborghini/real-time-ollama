import { useEffect, useRef, useState } from "react";

export default function useWebSocket(
    url: string,
    onMessage: (message: string) => void
) {
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        socketRef.current = new WebSocket(url);

        socketRef.current.onmessage = (data) => {
            const message = data.data;
            onMessage(message);
        };

        return () => {
            if (socketRef.current === null) {
                return;
            }
            socketRef.current.close();
        };
    }, [url]);

    const sendMessage = (msg: string) => {
        if (socketRef.current === null) {
            return;
        }
        if (socketRef.current.readyState === WebSocket.OPEN) {
            socketRef.current.send(msg);
            console.log("Send message: ", msg);
        }
    };

    return { sendMessage };
}
