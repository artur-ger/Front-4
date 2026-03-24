import { useCallback, useState } from "react";
import type { Message } from "../../types/message";
import { InputArea } from "./InputArea";
import { MessageList } from "./MessageList";

function randomDelayMs() {
  return 1000 + Math.floor(Math.random() * 1000);
}

const MOCK_REPLIES = [
  "Понял, спасибо за сообщение!",
  "Интересная мысль. Могу уточнить детали?",
  "Кратко: да, это возможно.",
  "Сейчас я в демо-режиме и отвечаю заготовками.",
];

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = useCallback((text: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const delay = randomDelayMs();
    window.setTimeout(() => {
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)]!,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, delay);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        maxHeight: 560,
      }}
    >
      <MessageList messages={messages} isLoading={isLoading} />
      <InputArea onSend={handleSend} isLoading={isLoading} />
    </div>
  );
}
