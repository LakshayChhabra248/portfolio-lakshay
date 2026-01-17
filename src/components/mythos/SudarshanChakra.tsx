import { motion } from 'framer-motion';

const SudarshanChakra = () => {
    return (
        <motion.div
            style={{
                width: '100px',
                height: '100px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative'
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
            {/* Outer Ring with Spikes */}
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" stroke="var(--color-gold)" strokeWidth="2" strokeOpacity="0.8" />
                <circle cx="50" cy="50" r="35" stroke="var(--color-agni)" strokeWidth="1" strokeOpacity="0.5" />

                {/* Spikes */}
                {[...Array(12)].map((_, i) => (
                    <motion.path
                        key={i}
                        d="M50 10 L55 25 L45 25 Z"
                        fill="var(--color-gold)"
                        transform={`rotate(${i * 30} 50 50)`}
                    />
                ))}

                {/* Inner Pattern */}
                <circle cx="50" cy="50" r="15" fill="var(--color-aether-glow)" />
                <circle cx="50" cy="50" r="5" fill="var(--color-gold)" />
            </svg>

            {/* Glow Effect */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%)',
                    zIndex: -1
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
            />
        </motion.div>
    );
};

export default SudarshanChakra;
