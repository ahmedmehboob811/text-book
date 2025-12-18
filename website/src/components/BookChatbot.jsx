import React, { useState } from 'react';
import styles from './BookChatbot.module.css'; // Import the CSS module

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
    <div className={styles.container}>
      <div className={styles.header}>Book Query Assistant</div>
      <form onSubmit={handleSubmit} className={styles.body}>
        <div className={styles.inputGroup}>
          <label htmlFor="question" className={styles.label}>Your Question:</label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            className={styles.textarea}
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="chapter" className={styles.label}>Chapter (optional):</label>
          <input
            type="text"
            id="chapter"
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            className={styles.input}
            placeholder="e.g., 'chapter1-introduction-to-physical-ai'"
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="userBackground" className={styles.label}>Your Background:</label>
          <input
            type="text"
            id="userBackground"
            value={userBackground}
            onChange={(e) => setUserBackground(e.target.value)}
            required
            className={styles.input}
            placeholder="e.g., 'high school student', 'researcher'"
          />
        </div>

        <div className={styles.checkboxGroup}>
          <input
            type="checkbox"
            id="translateToUrdu"
            checked={translateToUrdu}
            onChange={(e) => setTranslateToUrdu(e.target.checked)}
          />
          <label htmlFor="translateToUrdu" className={styles.label}>Translate to Urdu?</label>
        </div>

        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? 'Generating Answer...' : 'Get Answer'}
        </button>

        {error && <div className={styles.error}>Error: {error}</div>}

        {answer && (
          <div className={styles.responseArea}>
            <strong>Answer:</strong>
            <p>{answer}</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookChatbot;