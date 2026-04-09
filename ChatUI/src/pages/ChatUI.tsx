import React from "react";

interface Message {
  id: number;
  text: string;
  sender: "me" | "other";
  time: string;
}

const messages: Message[] = [
  { id: 1, text: "Hello Everyone How are you?", sender: "other", time: "10:00 AM" },
  { id: 2, text: "We are All fine sir ", sender: "me", time: "10:01 AM" },
  { id: 3, text: "What about the project?", sender: "other", time: "10:02 AM" },
  { id: 4, text: " it will complete by tomorrow", sender: "me", time: "10:03 AM" },
  { id: 5, text: "Great! do it.", sender: "other", time: "10:04 AM" },
];

const ChatUI: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-orange-50">
      <div className="w-full max-w-md h-150 bg-white shadow-xl rounded-2xl flex flex-col border">

      
        <div className="bg-gradient-to-r from-orange-100 to-green-200 text-black p-4 rounded-t-2xl">
          <h2 className="text-lg font-semibold">🇮🇳 Indian Chat</h2>
          <p className="text-sm opacity-90">Online</p>
        </div>

    
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-orange-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl shadow-sm ${
                  msg.sender === "me"
                    ? "bg-green-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none border"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <span className="text-[10px] opacity-70 block text-right mt-1">
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
        </div>

      
        <div className="p-3 border-t flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <button className="bg-orange-100 hover:bg-orange-300 text-black. px-4 py-2 rounded-full">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatUI;