"use client";

import ProNav from "@/components/pro/ProNav";
import ChatAssistant from "@/components/ChatAssistant";

export default function AssistantPage() {
  return (
    <div className="ast-shell" style={{ height: "100dvh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div className="ast-car-bg" aria-hidden />
      <ProNav hideBottomNav />
      <div style={{ flex: 1, minHeight: 0, position: "relative", zIndex: 1 }}>
        <ChatAssistant heightClassName="h-full" chatOnly />
      </div>
    </div>
  );
}