import { useState } from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * NameInput Component
 * Handles user name input with validation (alphabetic characters and spaces only)
 */
const NameInput = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation: Only alphabetic characters and spaces allowed
  const isValidName = (inputName) => {
    const trimmedName = inputName.trim();
    if (!trimmedName) return false;
    return /^[A-Za-z\s]+$/.test(trimmedName);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isValidName(name)) {
      setError('Please enter a valid name with letters only');
      return;
    }

    setError('');
    setIsSubmitting(true);
    
    // Simulate brief processing for smooth UX
    setTimeout(() => {
      onSubmit(name.trim());
      setIsSubmitting(false);
    }, 300);
  };

  const handleChange = (e) => {
    setName(e.target.value);
    if (error) setError(''); // Clear error on new input
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="card"
    >
      <h1>Happy Valentine&apos;s Day!</h1>
      <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
        Enter your name to receive a special Valentine&apos;s surprise
      </p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            className={`input-field ${error ? 'error' : ''}`}
            placeholder="Enter your name..."
            value={name}
            onChange={handleChange}
            disabled={isSubmitting}
            autoFocus
          />
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="error-message"
            >
              <span>⚠</span> {error}
            </motion.div>
          )}
        </div>

        <button 
          type="submit" 
          className="btn"
          disabled={isSubmitting || !name.trim()}
        >
          {isSubmitting ? 'Processing...' : 'Continue'}
        </button>
      </form>
    </motion.div>
  );
};

NameInput.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default NameInput;
