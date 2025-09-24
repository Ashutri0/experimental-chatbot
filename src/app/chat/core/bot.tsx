"use client";
import { useState } from "react";
import ChatScreen from "./chat_screen";
import MessageBox from "./messagebox";

export default function AppBot() {
  type Message = { role: "user" | "bot"; text: string };

  const [messages, setMessages] = useState<Message[]>([]);
  const [userMessage, setUserMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const generateBotResponse = (userMessage: string): string => {
    return `You said: "${userMessage}". This is a dummy bot response.`;
  };

  const sendMessage = async () => {
    if (!userMessage.trim()) return;

    setLoading(true);

    // Add user message (right side)
    const newUserMessage: Message = { role: "user", text: userMessage };
    setMessages((prev) => [...prev, newUserMessage]);

    // Generate bot response
    const botResponseText = generateBotResponse(userMessage);
    const newBotMessage: Message = { role: "bot", text: botResponseText };

    // Delay for a natural feel
    setTimeout(() => {
      setMessages((prev) => [...prev, newBotMessage]);
      setLoading(false);
    }, 500);

    setUserMessage("");
  };

  const handleResetChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-76px)] bg-gray-900 text-gray-100 relative">
      <ChatScreen messages={messages} />

      <MessageBox
        userMessage={userMessage}
        setUserMessage={setUserMessage}
        sendMessage={sendMessage}
        loading={loading}
      />

      <div className="p-1 flex justify-end absolute bottom-0 md:bottom-5 right-1/2 md:right-1/12">
        <button
          onClick={handleResetChat}
          className="text-red-600 text-xs rounded-lg hover:text-red-700 transition duration-200"
        >
          Reset Chat
        </button>
      </div>
    </div>
  );
}
