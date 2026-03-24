import { useEffect, useRef } from "react";
import type { Message as MessageModel } from "../../types/message";
import { Message } from "./Message";
import { TypingIndicator } from "./TypingIndicator";

export interface MessageListProps {
  messages: MessageModel[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "4px 2px 8px",
        minHeight: 0,
      }}
    >
      {messages.map((m) => (
        <Message key={m.id} variant={m.role} content={m.content} />
      ))}
      <TypingIndicator isVisible={isLoading} />
      <div ref={endRef} aria-hidden />
    </div>
  );
}
