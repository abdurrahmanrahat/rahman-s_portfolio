"use client";

import "@n8n/chat/style.css";
import { useEffect } from "react";

export default function N8NChat() {
  useEffect(() => {
    const loadChat = async () => {
      const { createChat } = await import("@n8n/chat");

      createChat({
        webhookUrl:
          "https://n8n.srv1106977.hstgr.cloud/webhook/a424cbcb-e0dd-4e6a-a8ad-c382a44d039a/chat",
        mode: "window",
        loadPreviousSession: true,
        showWelcomeScreen: false,
        initialMessages: ["Hi there! How can I help you?"],
      });
    };

    loadChat();
  }, []);

  return <div id="n8n-chat"></div>;
}
