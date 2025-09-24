import { BiSolidSend } from "react-icons/bi";

type MessageBoxProps = {
  userMessage: string;
  setUserMessage: (message: string) => void;
  sendMessage: () => void;
  loading: boolean;
};

export default function MessageBox({
  userMessage,
  setUserMessage,
  sendMessage,
  loading,
}: MessageBoxProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); 
      if (userMessage.trim() && !loading) {
        sendMessage();
      }
    }
  };

  return (
    <div className="p-6 md:py-6 md:px-10 bg-slate-900/50 backdrop-blur-sm border-t border-slate-700/50">
      <div className="flex gap-4 items-center">
        <textarea
          placeholder="Type your message here..."
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg py-3 pl-4 pr-12 text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none transition-all duration-200"
          rows={1}
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        ></textarea>

        <button
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-2 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
          onClick={sendMessage}
          disabled={loading || !userMessage.trim()}
        >
          <BiSolidSend size={24} />
        </button>
      </div>
      <p className="text-xs text-center text-slate-500 mt-2">
        Experimental GPT is made for fun. Enjoy!!
      </p>
    </div>
  );
}
