import React, { useState } from "react";
import ChatBot from "./ChatBot"; // This is your chatbot file

const ChatBotWidget = () => {
  // isOpen will be true when chatbot is open, false when closed
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* The round floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)} // Change open/close when clicked
        style={{
          position: "fixed",  // Stays in the same place on screen
          bottom: "20px",     // 20px from the bottom
          right: "20px",      // 20px from the right
          width: "60px",      // Round size
          height: "60px",
          borderRadius: "50%", // Makes it a circle
          backgroundColor: "#4caf50", // Green background
          color: "#fff",             // White text/icon
          border: "none",
          fontSize: "24px", // Size of the 💬 icon
          cursor: "pointer",
          boxShadow: "0 4px 6px rgba(0,0,0,0.2)", // A little shadow
          zIndex: 1000 // Makes sure it’s on top
        }}
      >
        💬
      </button>

      {/* The chat window that shows only if isOpen is true */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "90px", // Sits above the button
            right: "20px",
            background: "#fff",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            zIndex: 999
          }}
        >
          <ChatBot /> {/* This shows your chatbot */}
        </div>
      )}
    </div>
  );
};

export default ChatBotWidget;
