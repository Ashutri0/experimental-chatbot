import { FaEarlybirds } from "react-icons/fa";
import { GiAnimalSkull } from "react-icons/gi";

type Message = {
  role: "user" | "bot";
  text: string;
};

interface ChatScreenProps {
  messages: Message[];
}

export default function ChatScreen({ messages }: ChatScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6 chat-messages">
      <div className="flex flex-col gap-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {/* Avatar */}
            {message.role === "bot" && (
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
                <GiAnimalSkull size={24} />
              </div>
            )}

            <div
              className={`p-4 rounded-lg max-w-lg ${
                message.role === "bot"
                  ? "bg-slate-800 text-slate-300"
                  : "bg-indigo-600 text-white"
              }`}
            >
              <p>{message.text}</p>
            </div>

            {message.role === "user" && (
              <FaEarlybirds
                size={24}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0 p-2 bg-indigo-800"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
