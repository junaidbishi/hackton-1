import React from 'react';
import './ChatInterface.css';

const MessageList = ({ messages }) => {
  return (
    <div className="message-list">
      {messages.length === 0 ? (
        <div className="welcome-message">
          <p>Hello! I'm your ROS2 book assistant.</p>
          <p>Ask me any questions about ROS2 concepts, and I'll do my best to help based on the book content.</p>
        </div>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-content">
              <p>{message.text}</p>
              {message.sources && message.sources.length > 0 && (
                <div className="sources">
                  <details>
                    <summary>Sources</summary>
                    <ul>
                      {message.sources.map((source, index) => (
                        <li key={index} className="source-item">
                          <strong>{source.chapter}</strong>: {source.content.substring(0, 100)}...
                        </li>
                      ))}
                    </ul>
                  </details>
                </div>
              )}
            </div>
            <div className="message-timestamp">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MessageList;