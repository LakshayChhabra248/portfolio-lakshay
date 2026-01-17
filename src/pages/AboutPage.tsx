import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Scroll, Compass, Zap, BookOpen } from 'lucide-react';
import './AboutPage.css';

const StorySection = ({ icon: Icon, title, text, index }: { icon: any, title: string, text: string, index: number }) => {
    return (
        <motion.div
            className="story-section"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-20%" }}
            transition={{ duration: 0.8 }}
        >
            <div className="story-icon-wrapper">
                <Icon size={40} className="story-icon" />
            </div>
            <div className="story-content">
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
        </motion.div>
    );
};

const AboutPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);


    const storyChapters = [
        {
            icon: Compass,
            title: "The Origin",
            text: "It began with a curiosity for the unknown. Like an ancient navigator charting star maps, I dove into the vast ocean of code, seeking not just to understand, but to create."
        },
        {
            icon: Zap,
            title: "The Awakening",
            text: "Mastering the Astras of full-stack development was my tapasya. From the precision of Python to the fluidity of React, I forged weapons to build digital realms."
        },
        {
            icon: Scroll,
            title: "The Philosophy",
            text: "I believe code is modern magic (Siddhi). A well-crafted application is not just a tool; it is an experience, an illusion (Maya) that feels more real than reality."
        },
        {
            icon: BookOpen,
            title: "The Vision",
            text: "My quest continues. To merge the wisdom of the past with the algorithms of the future. To build systems that are not only functional but possess a soul."
        }
    ];

    return (
        <div className="about-page" ref={containerRef}>
            <motion.div
                className="maya-background"
                style={{ y: backgroundY }}
            />

            <div className="container story-container">
                <motion.header
                    className="about-header"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1>The Scroll of Time</h1>
                    <span className="subtitle">My Journey Through the Digital Samsara</span>
                </motion.header>

                <div className="timeline">
                    <motion.div
                        className="timeline-line"
                        style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
                    />

                    {storyChapters.map((chapter, index) => (
                        <StorySection key={index} {...chapter} index={index} />
                    ))}
                </div>

                <motion.div
                    className="about-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p>The story is still being written...</p>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;
