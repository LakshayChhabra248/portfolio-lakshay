import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import MythoCard from '../components/common/MythoCard';
import MythoButton from '../components/common/MythoButton';
import './Projects.css';

interface Project {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    repo?: string;
    featured?: boolean;
}

const projects: Project[] = [
    {
        title: "ScoreSight",
        description: "Transforming student performance data into actionable insights. Features smart CSV loading, automatic topper identification, and rich visualization reports.",
        tech: ["Python", "CustomTkinter", "Data Analytics"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248",
        featured: true
    },
    {
        title: "Gemini AI ChatBot",
        description: "Experience the power of AI with real-time intelligent conversations. Context-aware, scalable, and wrapped in a modern intuitive interface.",
        tech: ["Python", "Gemini API", "AI"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248",
        featured: true
    },
    {
        title: "SyncTune",
        description: "Synchronize audio playback across multiple Android devices in real-time. Designing for ultra-low latency and perfect synchronization.",
        tech: ["Kotlin", "C++", "Android"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248",
        featured: true
    },
    {
        title: "PyPigeon",
        description: "Automated WhatsApp messaging suite for business communications. Features excel integration and anti-spam protection.",
        tech: ["Python", "Selenium", "Streamlit"],
        link: "#",
        repo: "https://github.com/LakshayChhabra248",
        featured: true
    }
];

const ProjectCard = ({ project, index }: { project: Project, index: number }) => (
    <MythoCard className="project-card-wrapper" delay={index * 0.1}>
        <motion.div
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            <div className="card-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                    {project.tech.map((t, i) => (
                        <span key={i} className="tech-badge">{t}</span>
                    ))}
                </div>
                <div className="card-actions">
                    <MythoButton href={project.repo} target="_blank" rel="noopener noreferrer" className="action-btn" variant="secondary">
                        <Github size={18} /> Code
                    </MythoButton>
                    {project.link && (
                        <MythoButton href={project.link} target="_blank" rel="noopener noreferrer" className="action-btn" variant="primary">
                            <ExternalLink size={18} /> View
                        </MythoButton>
                    )}
                </div>
            </div>
        </motion.div>
    </MythoCard>
);

const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <span className="section-subtitle">The Srishti</span>
                    <h2>Karma & Code</h2>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <motion.div
                    className="gateway-container"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <MythoButton to="/projects">
                        Open the Archives <ArrowRight size={20} />
                    </MythoButton>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
