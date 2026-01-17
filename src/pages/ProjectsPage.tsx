import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import MythoButton from '../components/common/MythoButton';
import { useFirestore } from '../hooks/useFirestore';
import '../sections/Projects.css';

type Category = 'All' | 'AI' | 'App' | 'Web' | 'Tools';

// Static Data (The "Old Projects")
const staticProjects = [
    {
        title: "ScoreSight",
        category: "AI",
        description: "Transforming student performance data into actionable insights. Features smart CSV loading, automatic topper identification, and rich visualization reports.",
        tech: ["Python", "CustomTkinter", "Data Analytics"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "Gemini AI ChatBot",
        category: "AI",
        description: "Experience the power of AI with real-time intelligent conversations. Context-aware, scalable, and wrapped in a modern intuitive interface.",
        tech: ["Python", "Gemini API", "AI"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "SyncTune",
        category: "App",
        description: "Synchronize audio playback across multiple Android devices in real-time. Designing for ultra-low latency and perfect synchronization.",
        tech: ["Kotlin", "C++", "Android"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "Neo-Card",
        category: "App",
        description: "Revolutionary NFC-based system for modern school management. detailed student ID cards, cashless payment, and location tracking.",
        tech: ["Kotlin", "JavaScript", "Java"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "PyPigeon",
        category: "Tools",
        description: "Automated WhatsApp messaging suite for business communications. Features excel integration and anti-spam protection.",
        tech: ["Python", "Selenium", "Streamlit"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "Clear the Clutter",
        category: "Tools",
        description: "Smart file organizer that automatically sorts files by type. Define custom rules and handle large directories with ease.",
        tech: ["Python", "JavaScript"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "CSV Analyzer",
        category: "Tools",
        description: "Powerful CSV analysis tool with an intuitive GUI for exploring data trends, statistical aggregations and generating insights.",
        tech: ["Python", "Pandas"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "World of Mathematics",
        category: "Tools",
        description: "Comprehensive mathematical toolkit including geometry tools, statistical analysis, and unit conversions.",
        tech: ["Python"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "Intelligent Playlist Sorter",
        category: "AI",
        description: "ML-powered playlist organizer that creates coherent listening experiences based on user habits and mood continuity.",
        tech: ["Python", "Pandas", "NumPy"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    },
    {
        title: "Hangman Game",
        category: "Web",
        description: "Classic hangman reimagined with AI assistance and a stunning modern interface.",
        tech: ["Python"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248"
    }
];

const categories: Category[] = ['All', 'AI', 'App', 'Tools', 'Web'];

const ProjectsPage = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('All');
    const { data: dynamicProjects } = useFirestore('projects');

    // Combine Static and Dynamic Projects
    const allProjects = [
        ...staticProjects,
        ...(dynamicProjects || []).filter((d: any) => !staticProjects.some(s => s.title === d.title))
    ];

    const filteredProjects = activeCategory === 'All'
        ? allProjects
        : allProjects.filter((p: any) => p.category === activeCategory);

    return (
        <div className="projects-section">
            <div className="container">
                <MythoButton to="/" variant="ghost" style={{ marginBottom: '2rem' }}>
                    <ArrowLeft size={20} /> Return to Ranbhoomi
                </MythoButton>

                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="section-subtitle">THE COMPLETE ARCHIVE</span>
                    <h2>Vijayas: The Hall of Victories</h2>
                </motion.div>

                {/* Weapon Selector */}
                <motion.div
                    className="weapon-selector"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`weapon-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                <motion.div layout className="projects-grid">
                    <AnimatePresence mode='popLayout'>
                        {filteredProjects.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center text-gray-500 py-20"
                            >
                                No projects forged in this category yet.
                            </motion.div>
                        )}
                        {filteredProjects.map((project: any) => (
                            <motion.div
                                layout
                                key={project.id || project.title}
                                className="project-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                viewport={{ once: true }}
                            >
                                <div className="card-content">
                                    <span className="project-category">{project.category}</span>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-desc">{project.description}</p>
                                    <div className="project-tech">
                                        {Array.isArray(project.tech) && project.tech.map((t: string, i: number) => (
                                            <span key={i} className="tech-badge">{t}</span>
                                        ))}
                                    </div>
                                    <div className="card-actions">
                                        {project.repo && (
                                            <MythoButton href={project.repo} target="_blank" rel="noopener noreferrer" className="action-btn" variant="secondary">
                                                <Github size={18} /> Code
                                            </MythoButton>
                                        )}
                                        {project.link && project.link !== "#" && (
                                            <MythoButton href={project.link} target="_blank" rel="noopener noreferrer" className="action-btn" variant="primary">
                                                <ExternalLink size={18} /> View
                                            </MythoButton>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default ProjectsPage;
