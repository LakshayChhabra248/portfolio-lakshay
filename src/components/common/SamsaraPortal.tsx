import { motion } from 'framer-motion';

const SamsaraPortal = () => {
    return (
        <motion.div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 9999,
                pointerEvents: 'none',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
        >
            <motion.div
                style={{
                    width: '150vmax',
                    height: '150vmax',
                    borderRadius: '50%',
                    background: 'conic-gradient(from 0deg, transparent 0%, var(--color-gold) 20%, var(--color-agni) 50%, var(--color-gold) 80%, transparent 100%)',
                    maskImage: 'radial-gradient(circle, transparent 30%, black 70%)',
                    WebkitMaskImage: 'radial-gradient(circle, transparent 30%, black 70%)',
                }}
                animate={{ rotate: 360, scale: [0, 1.5] }}
                transition={{ duration: 1, ease: "easeInOut" }}
            />
        </motion.div>
    );
};

export default SamsaraPortal;
