// Comment.js
import React, { useState } from 'react';
import './CSS/Comment.css';

function Comment() {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState('');

  const handlePost = () => {
    if (input.trim() !== '') {
      const newComment = {
        id: Date.now(),
        text: input,
        timestamp: new Date().toLocaleString(),
        user: 'You', // You can replace this with dynamic user data
      };
      setComments([newComment, ...comments]);
      setInput('');
    }
  };

  return (
    <div className="comment-container">
      <h2 className="comment-title">Comments</h2>
      <div className="comment-input-section">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a comment..."
        />
        <button onClick={handlePost}>Post</button>
      </div>
      <div className="comment-list">
        {comments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <div className="comment-user">{comment.user}</div>
            <div className="comment-text">{comment.text}</div>
            <div className="comment-time">{comment.timestamp}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Comment;