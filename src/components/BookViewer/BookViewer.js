import React from 'react';
import './BookViewer.css';

const BookViewer = ({ chapter, onTextSelect }) => {
  const handleTextSelection = () => {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText && onTextSelect) {
      onTextSelect(selectedText);
    }
  };

  return (
    <div className="book-viewer" onMouseUp={handleTextSelection}>
      <div className="book-content">
        {chapter ? (
          <>
            <h1>{chapter.title}</h1>
            <div dangerouslySetInnerHTML={{ __html: chapter.content }} />
          </>
        ) : (
          <p>Select a chapter to view its content.</p>
        )}
      </div>
    </div>
  );
};

export default BookViewer;