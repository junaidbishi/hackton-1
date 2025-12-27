import React from 'react';
import Layout from '@theme/Layout';
import ChatWindow from '../components/ChatInterface/ChatWindow';
import './ChatPage.css';

const ChatPage = () => {
  return (
    <Layout title="Chat with ROS2 Book" description="Interactive chat interface for the ROS2 Technical Book">
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--12">
            <h1>Chat with ROS2 Book Assistant</h1>
            <p>Ask questions about ROS2 concepts and get answers based on the book content.</p>
            <ChatWindow />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ChatPage;