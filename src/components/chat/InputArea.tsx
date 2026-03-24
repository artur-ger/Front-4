import { FormEvent, useState } from "react";

export interface InputAreaProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export function InputArea({ onSend, isLoading }: InputAreaProps) {
  const [value, setValue] = useState("");

  const trimmed = value.trim();
  const disabled = isLoading || trimmed.length === 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (disabled) return;
    onSend(trimmed);
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: 10,
        padding: "12px 0 0",
        borderTop: "1px solid var(--border)",
      }}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Сообщение…"
        disabled={isLoading}
        style={{
          flex: 1,
          padding: "10px 14px",
          borderRadius: 10,
          border: "1px solid var(--border)",
          background: "var(--input-bg)",
          color: "var(--text)",
          fontSize: 15,
        }}
      />
      <button
        type="submit"
        disabled={disabled}
        style={{
          padding: "10px 18px",
          borderRadius: 10,
          border: "none",
          fontWeight: 600,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.55 : 1,
          background: "var(--accent)",
          color: "#fff",
        }}
      >
        Отправить
      </button>
    </form>
  );
}
