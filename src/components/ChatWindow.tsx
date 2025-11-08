// src/pages/ChatWindow.tsx
import React from "react";
import { useParams } from "react-router-dom";

const ChatWindow: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="flex flex-col h-full p-4 bg-white">
      <h2 className="text-xl font-bold mb-4">Chat with Pet ID: {id}</h2>
      {/* Chat messages would go here */}
      <div className="flex-1 overflow-y-auto border p-2 rounded">
        <p>This is where chat messages for {id} will appear...</p>
      </div>
    </div>
  );
};

export default ChatWindow;
