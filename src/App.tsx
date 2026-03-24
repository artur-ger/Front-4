import { ChatWindow } from "./components/chat/ChatWindow";

export default function App() {
  return (
    <div className="app-shell">
      <header style={{ marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 700 }}>
          ДЗ 4 — Чат
        </h1>
        <p style={{ margin: "6px 0 0", opacity: 0.75, fontSize: 14 }}>
          Состояние, индикатор набора, автоскролл
        </p>
      </header>
      <ChatWindow />
    </div>
  );
}
