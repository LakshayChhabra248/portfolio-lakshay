import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Code2 } from 'lucide-react';
import MythoButton from '../components/common/MythoButton';
import { useFirestore } from '../hooks/useFirestore';
import { SKILL_ICONS } from '../utils/skillIcons';
import './SkillsArsenal.css';

type SkillCategory = 'All' | 'Astras' | 'Mantras' | 'Sutras' | 'Vidya';

const categories: SkillCategory[] = ['All', 'Astras', 'Mantras', 'Sutras', 'Vidya'];

// Static Data (The "Old Skills" - Keeping them as requested!)
const staticSkills = [
    // Astras (Languages)
    { name: "Python", category: "Astras", iconName: "Code2", level: "Mastery" },
    { name: "JavaScript", category: "Astras", iconName: "Code2", level: "Advanced" },
    { name: "TypeScript", category: "Astras", iconName: "Code2", level: "Advanced" },
    { name: "Java", category: "Astras", iconName: "Code2", level: "Proficient" },
    { name: "Kotlin", category: "Astras", iconName: "Code2", level: "Proficient" },
    { name: "C++", category: "Astras", iconName: "Code2", level: "Competent" },

    // Mantras (Frameworks/Libs)
    { name: "React", category: "Mantras", iconName: "Layout", level: "Expert" },
    { name: "Next.js", category: "Mantras", iconName: "Layout", level: "Advanced" },
    { name: "Tailwind", category: "Mantras", iconName: "Layout", level: "Advanced" },
    { name: "Streamlit", category: "Mantras", iconName: "Layout", level: "Expert" },
    { name: "Django", category: "Mantras", iconName: "Layout", level: "Competent" },
    { name: "Android SDK", category: "Mantras", iconName: "Globe", level: "Advanced" },

    // Sutras (Tools/DevOps)
    { name: "Git", category: "Sutras", iconName: "Terminal", level: "Advanced" },
    { name: "Docker", category: "Sutras", iconName: "Terminal", level: "Competent" },
    { name: "Firebase", category: "Sutras", iconName: "Database", level: "Proficient" },
    { name: "VS Code", category: "Sutras", iconName: "Terminal", level: "Mastery" },

    // Vidya (Core/AI/Data)
    { name: "Machine Learning", category: "Vidya", iconName: "Cpu", level: "Advanced" },
    { name: "Data Analysis", category: "Vidya", iconName: "Database", level: "Expert" },
    { name: "Gemini API", category: "Vidya", iconName: "Cpu", level: "Expert" },
    { name: "Pandas/NumPy", category: "Vidya", iconName: "Database", level: "Mastery" },
    { name: "System Design", category: "Vidya", iconName: "Globe", level: "Competent" }
];

const SkillsPage = () => {
    const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
    const { data: dynamicSkills } = useFirestore('skills');

    // Combine Static and Dynamic Skills
    // We filter out any dynamic skill that has the EXACT same name as a static one to avoid duplicates if you add them to DB later
    const allSkills = [
        ...staticSkills,
        ...(dynamicSkills || []).filter((d: any) => !staticSkills.some(s => s.name === d.name))
    ];

    const filteredSkills = activeCategory === 'All'
        ? allSkills
        : allSkills.filter((s: any) => s.category === activeCategory);

    return (
        <div className="skills-section">
            <div className="skills-container">
                <MythoButton to="/" variant="ghost" style={{ marginBottom: '2rem' }}>
                    <ArrowLeft size={20} /> Return to Ranbhoomi
                </MythoButton>

                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="section-subtitle">DIVINE ARSENAL</span>
                    <h2>Choose Your Astra</h2>
                </motion.div>

                {/* Arsenal Tabs */}
                <motion.div
                    className="holograhic-tabs"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Arsenal Grid */}
                <motion.div layout className="arsenal-grid">
                    <AnimatePresence mode='popLayout'>
                        {filteredSkills.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center text-gray-500 py-20"
                            >
                                No weapons found in this archive.
                            </motion.div>
                        )}
                        {filteredSkills.map((skill: any, index: number) => {
                            // Map iconName string to actual Icon component, fallback to Code2
                            const Icon = SKILL_ICONS[skill.iconName] || Code2;
                            return (
                                <motion.div
                                    layout
                                    key={skill.id || skill.name}
                                    className="astra-node"
                                    initial={{ opacity: 0, scale: 0, rotate: -45 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0, rotate: 45 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 20,
                                        delay: index * 0.05
                                    }}
                                >
                                    <Icon className="node-icon" />
                                    <span className="node-name">{skill.name}</span>
                                    <span className="node-level">{skill.level}</span>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default SkillsPage;
