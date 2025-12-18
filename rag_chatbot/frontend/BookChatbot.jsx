import React, { useState } from 'react';

// Basic styling for the chatbot widget
const chatbotStyles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    width: '400px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    backgroundColor: '#fff',
    margin: '20px auto',
  },
  header: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 15px',
    fontSize: '1.2em',
    textAlign: 'center',
  },
  body: {
    padding: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  inputGroup: {
    marginBottom: '10px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    fontSize: '0.9em',
    color: '#333',
  },
  input: {
    width: '100%',
    padding: '8px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '8px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    boxSizing: 'border-box',
    minHeight: '60px',
    resize: 'vertical',
  },
  checkboxGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginBottom: '10px',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1em',
    marginTop: '10px',
    transition: 'background-color 0.2s',
  },
  buttonHover: {
    backgroundColor: '#0056b3',
  },
  responseArea: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    border: '1px solid #eee',
    borderRadius: '4px',
    whiteSpace: 'pre-wrap', // Preserves whitespace and line breaks
    maxHeight: '300px',
    overflowY: 'auto',
    fontSize: '0.9em',
  },
  error: {
    color: 'red',
    marginTop: '10px',
    fontSize: '0.9em',
  },
  loading: {
    marginTop: '10px',
    color: '#555',
    fontSize: '0.9em',
    textAlign: 'center',
  }
};

const BookChatbot = () => {
  const [question, setQuestion] = useState('');
  const [chapter, setChapter] = useState('');
  const [userBackground, setUserBackground] = useState('');
  const [translateToUrdu, setTranslateToUrdu] = useState(false);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAnswer('');
    setError(null);

    const payload = {
      question,
      chapter: chapter || null, // Send null if empty string
      user_background: userBackground,
      translate_to_urdu: translateToUrdu,
    };

    try {
      // Assuming your FastAPI backend is running on http://localhost:8000
      const response = await fetch('http://localhost:8000/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Something went wrong with the request.');
      }

      const data = await response.json();
      setAnswer(data.answer);
    } catch (err) {
      setError(err.message);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={chatbotStyles.container}>
      <div style={chatbotStyles.header}>Book Query Assistant</div>
      <form onSubmit={handleSubmit} style={chatbotStyles.body}>
        <div style={chatbotStyles.inputGroup}>
          <label htmlFor="question" style={chatbotStyles.label}>Your Question:</label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            style={chatbotStyles.textarea}
          />
        </div>

        <div style={chatbotStyles.inputGroup}>
          <label htmlFor="chapter" style={chatbotStyles.label}>Chapter (optional):</label>
          <input
            type="text"
            id="chapter"
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            style={chatbotStyles.input}
            placeholder="e.g., 'chapter1-introduction-to-physical-ai'"
          />
        </div>

        <div style={chatbotStyles.inputGroup}>
          <label htmlFor="userBackground" style={chatbotStyles.label}>Your Background:</label>
          <input
            type="text"
            id="userBackground"
            value={userBackground}
            onChange={(e) => setUserBackground(e.target.value)}
            required
            style={chatbotStyles.input}
            placeholder="e.g., 'high school student', 'researcher'"
          />
        </div>

        <div style={chatbotStyles.checkboxGroup}>
          <input
            type="checkbox"
            id="translateToUrdu"
            checked={translateToUrdu}
            onChange={(e) => setTranslateToUrdu(e.target.checked)}
          />
          <label htmlFor="translateToUrdu" style={chatbotStyles.label}>Translate to Urdu?</label>
        </div>

        <button type="submit" disabled={loading} style={chatbotStyles.button}>
          {loading ? 'Generating Answer...' : 'Get Answer'}
        </button>

        {error && <div style={chatbotStyles.error}>Error: {error}</div>}

        {answer && (
          <div style={chatbotStyles.responseArea}>
            <strong>Answer:</strong>
            <p>{answer}</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookChatbot;
