import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Cpu, Globe } from 'lucide-react';
import MythoCard from '../components/common/MythoCard';
import './Skills.css';

const SkillCard = ({ title, icon: Icon, skills, index }: { title: string, icon: any, skills: string[], index: number }) => (
    <MythoCard className="skill-card-wrapper" delay={index * 0.1}>
        <motion.div
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <div className="skill-header">
                <Icon className="skill-icon" size={24} />
                <h3>{title}</h3>
            </div>
            <div className="skill-tags">
                {skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                ))}
            </div>
        </motion.div>
    </MythoCard>
);

const Skills = () => {
    const skillCategories = [
        {
            title: "Mantra (Languages)",
            icon: Code2,
            skills: ["Python", "Java", "JavaScript", "TypeScript", "Kotlin", "C++"]
        },
        {
            title: "Yantra (Frameworks)",
            icon: Layout,
            skills: ["React", "Streamlit", "CustomTkinter", "Next.js", "Tailwind"]
        },
        {
            title: "Veda (Data)",
            icon: Database,
            skills: ["Pandas", "NumPy", "SQL", "Data Analysis", "Visualization"]
        },
        {
            title: "Buddhi (Intelligence)",
            icon: Cpu,
            skills: ["Gemini API", "Machine Learning", "Automation", "Selenium"]
        },
        {
            title: "Shastra (Tools)",
            icon: Server,
            skills: ["Git", "GitHub", "VS Code", "Firebase", "Node.js"]
        },
        {
            title: "Brahmanda (Future)",
            icon: Globe,
            skills: ["Web Architecture", "Mobile Dev (Android)", "IOT Integrations"]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <span className="section-subtitle">The Armory</span>
                    <h2>Choose Your Astra</h2>
                </motion.div>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <SkillCard key={index} {...category} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
