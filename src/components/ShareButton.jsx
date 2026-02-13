import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * ShareButton Component
 * Enables sharing via Web Share API with clipboard fallback
 */
const ShareButton = ({ name }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const shareText = `Happy Valentine's Day! 💝 Check out this sweet Valentine's message I received!`;
  const shareUrl = window.location.href;

  const handleShare = async () => {
    // Check if Web Share API is supported (primarily mobile)
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Happy Valentine's Day ❤️",
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled or error occurred
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
          fallbackCopy();
        }
      }
    } else {
      // Fallback to clipboard copy for desktop
      fallbackCopy();
    }
  };

  const fallbackCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showSuccessMessage();
    } catch (err) {
      console.error('Copy failed:', err);
      // Manual fallback
      const textArea = document.createElement('textarea');
      textArea.value = `${shareText} ${shareUrl}`;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        showSuccessMessage();
      } catch (e) {
        console.error('Manual copy failed:', e);
      }
      document.body.removeChild(textArea);
    }
  };

  const showSuccessMessage = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn btn-secondary"
        onClick={handleShare}
      >
        📤 Share the Love
      </motion.button>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="share-success"
          >
            ✓ Copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

ShareButton.propTypes = {
  name: PropTypes.string.isRequired,
};

export default ShareButton;
