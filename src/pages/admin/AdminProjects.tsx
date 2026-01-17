import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import MythoButton from '../../components/common/MythoButton';
import { useFirestore } from '../../hooks/useFirestore';
import './Admin.css';

const AdminProjects = () => {
    const navigate = useNavigate();
    const { data: projects, loading, error, remove } = useFirestore('projects');

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
            await remove(id);
        }
    };

    if (loading) return <div style={{ color: 'var(--color-gold)', padding: '2rem', textAlign: 'center' }}>Loading Archive...</div>;
    if (error) return <div style={{ color: '#ef4444', padding: '2rem', textAlign: 'center' }}>Error: {error}</div>;

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1 className="admin-title">Project Archive</h1>
                <MythoButton variant="primary" onClick={() => navigate('/admin/projects/new')}>
                    <Plus size={18} /> Forge Project
                </MythoButton>
            </div>

            <div className="admin-grid">
                {projects.length === 0 ? (
                    <div className="admin-empty-state">
                        <Plus size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <h3>The Archive is Empty</h3>
                        <p style={{ marginBottom: '1.5rem' }}>Forge your first project to begin populating the arsenal.</p>
                        <MythoButton variant="primary" onClick={() => navigate('/admin/projects/new')}>
                            Forge Project
                        </MythoButton>
                    </div>
                ) : (
                    projects.map((project) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="admin-card"
                        >
                            <div className="admin-card-content">
                                <span className="admin-card-category">{project.category}</span>
                                <h3 className="admin-card-title">{project.title}</h3>
                                <p className="admin-card-desc">{project.description}</p>
                                <div>
                                    {project.tech?.slice(0, 3).map((t: string, i: number) => (
                                        <span key={i} className="admin-tag">{t}</span>
                                    ))}
                                    {project.tech?.length > 3 && (
                                        <span className="admin-tag">+{project.tech.length - 3}</span>
                                    )}
                                </div>
                            </div>

                            <div className="admin-card-footer">
                                <button
                                    onClick={() => navigate(`/admin/projects/edit/${project.id}`)}
                                    className="admin-action-btn btn-edit"
                                >
                                    <Edit2 size={16} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(project.id)}
                                    className="admin-action-btn btn-delete"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminProjects;
