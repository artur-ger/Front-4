import type { MessageRole } from "../../types/message";

export interface MessageProps {
  variant: MessageRole;
  content: string;
}

export function Message({ variant, content }: MessageProps) {
  const isUser = variant === "user";

  return (
    <div
      className={`message message--${variant}`}
      style={{
        alignSelf: isUser ? "flex-end" : "flex-start",
        maxWidth: "min(85%, 520px)",
        padding: "10px 14px",
        borderRadius: 12,
        background: isUser ? "var(--user-bg)" : "var(--assistant-bg)",
        color: "var(--text)",
        lineHeight: 1.45,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
      }}
    >
      {content}
    </div>
  );
}
