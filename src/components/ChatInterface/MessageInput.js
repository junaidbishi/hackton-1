import React, { useState } from 'react';
import './ChatInterface.css';

const MessageInput = ({ onSendMessage, isLoading, selectedText }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="message-input-container">
      {selectedText && (
        <div className="selected-text-preview">
          <small>Context: "{selectedText.substring(0, 50)}..."</small>
        </div>
      )}
      <form onSubmit={handleSubmit} className="message-input-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask a question about ROS2..."
          disabled={isLoading}
          className="message-input"
        />
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className="send-button"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default MessageInput;