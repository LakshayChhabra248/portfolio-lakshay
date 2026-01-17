import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, X, Trash2 } from 'lucide-react';
import { useFirestore } from '../../hooks/useFirestore';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import './Admin.css';

const CATEGORIES = ['AI', 'App', 'Web', 'Tools'];

const AdminProjectForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { add, update, remove } = useFirestore('projects');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        category: 'AI',
        description: '',
        link: '',
        repo: '',
    });
    const [techInput, setTechInput] = useState('');
    const [techStack, setTechStack] = useState<string[]>([]);

    useEffect(() => {
        if (id) {
            fetchProject();
        }
    }, [id]);

    const fetchProject = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const docRef = doc(db, 'projects', id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData({
                    title: data.title || '',
                    category: data.category || 'AI',
                    description: data.description || '',
                    link: data.link || '',
                    repo: data.repo || '',
                });
                setTechStack(data.tech || []);
            }
        } catch (error) {
            console.error("Error fetching project:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTech = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && techInput.trim()) {
            e.preventDefault();
            if (!techStack.includes(techInput.trim())) {
                setTechStack([...techStack, techInput.trim()]);
            }
            setTechInput('');
        }
    };

    const removeTech = (tech: string) => {
        setTechStack(techStack.filter(t => t !== tech));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const projectData = {
            ...formData,
            tech: techStack,
        };

        let success = false;
        if (id) {
            success = await update(id, projectData);
        } else {
            success = await add(projectData);
        }

        setLoading(false);
        if (success) {
            navigate('/admin/projects');
        }
    };

    return (
        <div className="admin-page">
            {/* Back Button */}
            <button
                className="mytho-btn mytho-btn-ghost"
                onClick={() => navigate('/admin/projects')}
                style={{ marginBottom: '1.5rem' }}
            >
                <ArrowLeft size={18} /> Back to Archive
            </button>

            {/* Form Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="admin-form-card"
            >
                <div className="form-header">
                    <h1>{id ? 'Reforge Project' : 'Forge New Project'}</h1>
                    <p>Fill in the details to manifest this creation</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Title */}
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            required
                            className="form-input"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Project Name"
                        />
                    </div>

                    {/* Category */}
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <div className="category-selector">
                            {CATEGORIES.map(cat => (
                                <button
                                    type="button"
                                    key={cat}
                                    onClick={() => setFormData({ ...formData, category: cat })}
                                    className={`category-btn ${formData.category === cat ? 'active' : ''}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="form-group">
                        <label className="form-label">Technologies</label>
                        <div className="tech-input-wrapper">
                            {techStack.map(tech => (
                                <span key={tech} className="tech-tag">
                                    {tech}
                                    <button type="button" onClick={() => removeTech(tech)} className="tag-remove">
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                            <input
                                type="text"
                                className="tech-input"
                                placeholder="Type & Press Enter..."
                                value={techInput}
                                onChange={(e) => setTechInput(e.target.value)}
                                onKeyDown={handleAddTech}
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            required
                            rows={4}
                            className="form-input form-textarea"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Describe your creation..."
                        />
                    </div>

                    {/* Links Row */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Live Link <span className="optional">(Optional)</span></label>
                            <input
                                type="url"
                                className="form-input"
                                value={formData.link}
                                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">GitHub Repo <span className="optional">(Optional)</span></label>
                            <input
                                type="url"
                                className="form-input"
                                value={formData.repo}
                                onChange={(e) => setFormData({ ...formData, repo: e.target.value })}
                                placeholder="https://github.com/..."
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="form-actions">
                        {id ? (
                            <button
                                type="button"
                                onClick={async () => {
                                    if (window.confirm('Are you sure you want to delete this project?')) {
                                        await remove(id);
                                        navigate('/admin/projects');
                                    }
                                }}
                                className="mytho-btn mytho-btn-danger"
                            >
                                <Trash2 size={18} /> Delete Project
                            </button>
                        ) : <div></div>}

                        <button type="submit" className="mytho-btn mytho-btn-primary" disabled={loading}>
                            <Save size={18} /> {loading ? 'Forging...' : 'Save Project'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminProjectForm;
