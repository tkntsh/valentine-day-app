import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * PersonalizedMessage Component
 * Displays personalized Valentine's greeting with reveal button
 */
const PersonalizedMessage = ({ name, onRevealGift }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <div className="message-container">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="personalized-message"
        >
          Happy Valentine&apos;s Day, {name}!
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}
        >
          We&apos;ve prepared something special just for you...
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn"
          onClick={onRevealGift}
        >
          Reveal Your Valentine&apos;s Gift
        </motion.button>
      </div>
    </motion.div>
  );
};

PersonalizedMessage.propTypes = {
  name: PropTypes.string.isRequired,
  onRevealGift: PropTypes.func.isRequired,
};

export default PersonalizedMessage;
