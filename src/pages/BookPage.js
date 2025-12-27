import React from 'react';
import Layout from '@theme/Layout';
import './BookPage.css';

const BookPage = () => {
  return (
    <Layout title="ROS2 Book" description="ROS2 Technical Book Content">
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--12">
            <h1>ROS2 Technical Book</h1>
            <p>Explore the comprehensive guide to Robot Operating System 2 (ROS2).</p>
            <p>Use the navigation to browse different chapters, or ask questions using our chat assistant.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookPage;