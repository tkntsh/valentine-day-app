import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GiftReveal Component
 * Fetches and displays jokes from Official Joke API with fallback to love quotes
 */
const GiftReveal = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [contentType, setContentType] = useState('joke'); // 'joke' or 'quote'

  // Fallback static quote in case all APIs fail
  const fallbackQuote = {
    text: "Love is composed of a single soul inhabiting two bodies.",
    author: "Aristotle"
  };

  // Fetch joke from Official Joke API
  const fetchJoke = async () => {
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      if (!response.ok) throw new Error('Joke API failed');
      const data = await response.json();
      return {
        setup: data.setup,
        punchline: data.punchline,
        type: 'joke'
      };
    } catch (err) {
      console.error('Joke API error:', err);
      return null;
    }
  };

  // Fetch love quote from Quotable.io as fallback
  const fetchQuote = async () => {
    try {
      const response = await fetch('https://api.quotable.io/random?tags=love');
      if (!response.ok) throw new Error('Quote API failed');
      const data = await response.json();
      return {
        text: data.content,
        author: data.author,
        type: 'quote'
      };
    } catch (err) {
      console.error('Quote API error:', err);
      return null;
    }
  };

  // Main fetch function with fallback logic
  const fetchContent = async () => {
    setLoading(true);
    setError(false);

    // Try joke API first
    let result = await fetchJoke();
    
    // If joke fails, try quote API
    if (!result) {
      result = await fetchQuote();
    }

    // If both fail, use fallback
    if (!result) {
      setContent({ ...fallbackQuote, type: 'quote' });
      setContentType('quote');
      setError(true);
    } else {
      setContent(result);
      setContentType(result.type);
    }

    setLoading(false);
  };

  // Fetch content on component mount
  useEffect(() => {
    fetchContent();
  }, []);

  const handleGetAnother = () => {
    fetchContent();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <h2 style={{ marginBottom: '1.5rem' }}>Your Valentine&apos;s Gift</h2>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="spinner" />
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
              Preparing your surprise...
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={content?.setup || content?.text}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {contentType === 'joke' ? (
              <div className="joke-container">
                <p className="joke-setup">{content.setup}</p>
                <p className="joke-punchline">{content.punchline}</p>
                <p style={{ marginTop: '1rem', fontSize: '2rem' }}></p>
              </div>
            ) : (
              <div className="quote-container">
                <p className="quote-text">&ldquo;{content.text}&rdquo;</p>
                <p className="quote-author">— {content.author}</p>
              </div>
            )}

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ 
                  fontSize: '0.875rem', 
                  color: 'var(--text-secondary)', 
                  marginTop: '1rem' 
                }}
              >
                ℹ Showing a classic quote (API temporarily unavailable)
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="btn-group">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn"
          onClick={handleGetAnother}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Get Another'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default GiftReveal;
