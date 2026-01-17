import { motion } from 'framer-motion';

const TeerDhanush = () => {
    return (
        <div style={{ width: '40px', height: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            {/* The Divine Arrow (Teer) */}
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ filter: 'drop-shadow(0 0 8px var(--color-gold))' }}
            >
                <svg width="40" height="60" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Shaft */}
                    <line x1="20" y1="0" x2="20" y2="45" stroke="var(--color-gold)" strokeWidth="2" />
                    {/* Fletching */}
                    <path d="M20 0 L15 10 M20 0 L25 10" stroke="var(--color-agni)" strokeWidth="2" />
                    {/* Head */}
                    <path d="M20 60 L10 40 L20 45 L30 40 L20 60 Z" fill="var(--color-gold)" stroke="var(--color-agni)" strokeWidth="1" />
                </svg>
            </motion.div>

            {/* Energy Ripples */}
            <motion.div
                style={{
                    position: 'absolute',
                    bottom: '0px',
                    width: '20px',
                    height: '10px',
                    borderRadius: '50%',
                    border: '1px solid var(--color-gold)',
                    opacity: 0
                }}
                animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            />
        </div>
    );
};

export default TeerDhanush;
