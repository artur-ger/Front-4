export interface TypingIndicatorProps {
  isVisible: boolean;
}

export function TypingIndicator({ isVisible }: TypingIndicatorProps) {
  if (!isVisible) return null;

  return (
    <div
      className="typing-indicator"
      style={{
        alignSelf: "flex-start",
        display: "flex",
        gap: 6,
        padding: "12px 16px",
        borderRadius: 12,
        background: "var(--assistant-bg)",
      }}
      aria-live="polite"
      aria-label="Ассистент печатает"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--dot)",
            animation: `typing-bounce 1.2s ease-in-out ${i * 0.15}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
