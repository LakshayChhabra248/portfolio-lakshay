import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SudarshanChakra from '../components/mythos/SudarshanChakra';
import TeerDhanush from '../components/mythos/TeerDhanush';
import HolographicText from '../components/common/HolographicText';
import MythoButton from '../components/common/MythoButton';
import Vimana from '../components/mythos/Vimana';
import './Hero.css';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} id="hero" className="hero-section">
            <Vimana />
            <motion.div style={{ y, opacity }} className="hero-content">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="hero-emblem"
                >
                    <SudarshanChakra />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="hero-title agni-reveal"
                >
                    The Architect of <br />
                    <span className="text-highlight">
                        <HolographicText text="Digital Dharma" />
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="hero-subtitle"
                >
                    Lakshay Chhabra | AI Innovator & Full Stack Architect
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="hero-cta-container"
                >
                    {/* Replaced fire-btn with MythoButton "Begin the Yudh" */}
                    <MythoButton href="#projects">
                        Begin the Yudh
                    </MythoButton>
                </motion.div>
            </motion.div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="scroll-indicator"
            >
                <TeerDhanush />
            </motion.div>

            <div className="hero-background-elements">
                <div className="pillar pillar-left"></div>
                <div className="pillar pillar-right"></div>
            </div>
        </section>
    );
};

export default Hero;
