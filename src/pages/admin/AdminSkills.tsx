import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import MythoButton from '../../components/common/MythoButton';
import { useFirestore } from '../../hooks/useFirestore';
import { SKILL_ICONS } from '../../utils/skillIcons';
import './Admin.css';

const AdminSkills = () => {
    const navigate = useNavigate();
    const { data: skills, loading, error, remove } = useFirestore('skills');

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this skill?')) {
            await remove(id);
        }
    };

    if (loading) return <div style={{ color: 'var(--color-gold)', padding: '2rem', textAlign: 'center' }}>Loading Arsenal...</div>;
    if (error) return <div style={{ color: '#ef4444', padding: '2rem', textAlign: 'center' }}>Error: {error}</div>;

    const groupedSkills: Record<string, any[]> = skills.reduce((acc: any, skill) => {
        const cat = skill.category || 'Uncategorized';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(skill);
        return acc;
    }, {});

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1 className="admin-title">Skill Arsenal</h1>
                <MythoButton variant="primary" onClick={() => navigate('/admin/skills/new')}>
                    <Plus size={18} /> Empower Skill
                </MythoButton>
            </div>

            {Object.keys(groupedSkills).length === 0 && (
                <div className="admin-empty-state">
                    No skills found in the archive. Empower new ones to begin.
                </div>
            )}

            {Object.entries(groupedSkills).map(([category, items]: [string, any[]]) => (
                <div key={category} style={{ marginBottom: '3rem' }}>
                    <div className="admin-category-header">
                        <h2>{category}</h2>
                        <span>/{items.length} nodes</span>
                    </div>

                    <div className="admin-grid">
                        {items.map((skill) => {
                            const Icon = SKILL_ICONS[skill.iconName] || SKILL_ICONS['Code2'];
                            return (
                                <motion.div
                                    key={skill.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="admin-card"
                                >
                                    <div className="admin-card-content">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                            <div className="admin-icon-box">
                                                <Icon size={24} />
                                            </div>
                                            <span className="admin-card-category">{skill.level}</span>
                                        </div>
                                        <h3 className="admin-card-title">{skill.name}</h3>
                                    </div>

                                    <div className="admin-card-footer">
                                        <button
                                            onClick={() => navigate(`/admin/skills/edit/${skill.id}`)}
                                            className="admin-action-btn btn-edit"
                                        >
                                            <Edit2 size={14} /> Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(skill.id)}
                                            className="admin-action-btn btn-delete"
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminSkills;
