import React, { useState, useEffect } from 'react';
import { MessageList, MessageInput } from './';
import apiClient from '../../services/api';
import './ChatInterface.css';

const ChatWindow = ({ selectedText, onSendQuery }) => {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize session when component mounts
  useEffect(() => {
    initializeSession();
  }, []);

  const initializeSession = async () => {
    try {
      const response = await apiClient.createSession();
      setSessionId(response.session_id);
    } catch (error) {
      console.error('Error initializing session:', error);
    }
  };

  const handleSendMessage = async (message) => {
    if (!message.trim() || !sessionId || isLoading) return;

    setIsLoading(true);

    // Add user message to the chat
    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await apiClient.submitQuery(message, sessionId, selectedText || null);

      const botMessage = {
        id: Date.now() + 1,
        text: response.response,
        sender: 'bot',
        sources: response.sources || [],
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error connecting to the server.',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>ROS2 Book Assistant</h3>
        <p>Ask questions about ROS2 concepts</p>
      </div>

      <MessageList messages={messages} />

      <MessageInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        selectedText={selectedText}
      />
    </div>
  );
};

export default ChatWindow;