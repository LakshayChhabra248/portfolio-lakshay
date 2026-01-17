import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './AgniPreloader.css';

const AgniPreloader = ({ onComplete }: { onComplete: () => void }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 3500); // 3.5 seconds of loading
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="agni-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
        >
            <div className="preloader-content">
                <motion.div
                    className="burning-symbol"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                        scale: [0.8, 1.2, 1],
                        opacity: [0, 1, 1],
                        filter: ['blur(10px)', 'blur(0px)', 'blur(0px)']
                    }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <div className="inner-fire">ॐ</div>
                </motion.div>

                <motion.div
                    className="loading-bar"
                    initial={{ width: 0 }}
                    animate={{ width: "200px" }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                />

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Igniting The Soul...
                </motion.p>
            </div>
        </motion.div>
    );
};

export default AgniPreloader;
