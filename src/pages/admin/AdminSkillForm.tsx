import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Trash2 } from 'lucide-react';
import { useFirestore } from '../../hooks/useFirestore';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { SKILL_ICONS, ICON_NAMES } from '../../utils/skillIcons';
import './Admin.css';

const CATEGORIES = ['Astras', 'Mantras', 'Sutras', 'Vidya'];
const LEVELS = ['Mastery', 'Expert', 'Advanced', 'Proficient', 'Competent', 'Novice'];

const AdminSkillForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { add, update, remove } = useFirestore('skills');
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        category: 'Astras',
        level: 'Advanced',
        iconName: 'Code2',
    });

    useEffect(() => {
        if (id) {
            fetchSkill();
        }
    }, [id]);

    const fetchSkill = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const docRef = doc(db, 'skills', id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData({
                    name: data.name || '',
                    category: data.category || 'Astras',
                    level: data.level || 'Advanced',
                    iconName: data.iconName || 'Code2',
                });
            }
        } catch (error) {
            console.error("Error fetching skill:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        let success = false;
        if (id) {
            success = await update(id, formData);
        } else {
            success = await add(formData);
        }

        setLoading(false);
        if (success) {
            navigate('/admin/skills');
        }
    };

    return (
        <div className="admin-page">
            {/* Back Button */}
            <button
                className="mytho-btn mytho-btn-ghost"
                onClick={() => navigate('/admin/skills')}
                style={{ marginBottom: '1.5rem' }}
            >
                <ArrowLeft size={18} /> Back to Arsenal
            </button>

            {/* Form Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="admin-form-card"
            >
                <div className="form-header">
                    <h1>{id ? 'Refine Skill' : 'Empower New Skill'}</h1>
                    <p>Forge a new ability for your divine arsenal</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div className="form-group">
                        <label className="form-label">Skill Name</label>
                        <input
                            type="text"
                            required
                            className="form-input"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Python, React, Machine Learning"
                        />
                    </div>

                    {/* Category & Level Row */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                className="form-input form-select"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                {CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Proficiency</label>
                            <select
                                className="form-input form-select"
                                value={formData.level}
                                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                            >
                                {LEVELS.map(lvl => (
                                    <option key={lvl} value={lvl}>{lvl}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Icon Picker */}
                    <div className="form-group">
                        <label className="form-label">
                            Icon Sigil <span className="optional">({ICON_NAMES.length} available)</span>
                        </label>
                        <div className="icon-picker-grid">
                            {ICON_NAMES.map(iconName => {
                                const Icon = SKILL_ICONS[iconName];
                                const isSelected = formData.iconName === iconName;
                                return (
                                    <button
                                        key={iconName}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, iconName })}
                                        className={`icon-picker-item ${isSelected ? 'active' : ''}`}
                                        title={iconName}
                                    >
                                        <Icon size={24} strokeWidth={1.5} />
                                        <span>{iconName}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="form-actions">
                        {id ? (
                            <button
                                type="button"
                                onClick={async () => {
                                    if (window.confirm('Are you sure you want to delete this skill?')) {
                                        await remove(id);
                                        navigate('/admin/skills');
                                    }
                                }}
                                className="mytho-btn mytho-btn-danger"
                            >
                                <Trash2 size={18} /> Delete Skill
                            </button>
                        ) : <div></div>}

                        <button type="submit" className="mytho-btn mytho-btn-primary" disabled={loading}>
                            <Save size={18} /> {loading ? 'Empowering...' : 'Save Skill'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminSkillForm;
