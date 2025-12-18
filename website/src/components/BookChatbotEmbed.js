import React from 'react';
// Adjust the path based on where BookChatbot.jsx is relative to this file
// From website/src/components/ to rag_chatbot/frontend/
import BookChatbot from '../../../../rag_chatbot/frontend/BookChatbot'; 

function BookChatbotEmbed() {
  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', borderTop: '1px solid #eee' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Ask Our Textbook</h2>
      <BookChatbot />
    </div>
  );
}

export default BookChatbotEmbed;
