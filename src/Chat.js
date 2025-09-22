// Chat.js
import React, { useState } from 'react';
import './CSS/Chat.css';

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim() !== '') {
      const userMessage = input;
      setMessages([...messages, { sender: 'user', text: userMessage }]);
      setInput('');

      // Simulate AI reply
      setTimeout(() => {
        const aiReply = `AI: You said "${userMessage}"`;
        setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
      }, 500);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.sender === 'user' ? 'user' : 'ai'}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;