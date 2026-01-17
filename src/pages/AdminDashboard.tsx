import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Zap, Plus, ArrowRight, Sparkles } from 'lucide-react';
import './admin/Admin.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="admin-page">
            {/* Header */}
            <div className="admin-dashboard-header">
                <div className="header-glow"></div>
                <h1 className="admin-dashboard-title">Divine Arsenal Control</h1>
                <p className="admin-dashboard-subtitle">Command Center for the Warrior's Portfolio</p>
            </div>

            {/* Stats Overview (Optional decorative) */}
            <div className="admin-stats-row">
                <div className="admin-stat-box">
                    <Sparkles size={20} />
                    <span>Admin Mode Active</span>
                </div>
            </div>

            {/* Main Grid */}
            <div className="admin-dashboard-grid">
                {/* Projects Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="admin-dashboard-card"
                >
                    <div className="card-icon-wrapper">
                        <Briefcase size={32} />
                    </div>
                    <h2>Vijayas</h2>
                    <p className="card-subtitle">Projects Archive</p>
                    <p className="card-description">
                        Manage your conquests. Add new works, update details, or remove obsolete archives from your arsenal.
                    </p>
                    <div className="card-actions">
                        <button
                            className="mytho-btn mytho-btn-primary"
                            onClick={() => navigate('/admin/projects/new')}
                        >
                            <Plus size={18} /> Forge New
                        </button>
                        <button
                            className="mytho-btn mytho-btn-ghost"
                            onClick={() => navigate('/admin/projects')}
                        >
                            View All <ArrowRight size={16} />
                        </button>
                    </div>
                </motion.div>

                {/* Skills Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="admin-dashboard-card"
                >
                    <div className="card-icon-wrapper">
                        <Zap size={32} />
                    </div>
                    <h2>Astras</h2>
                    <p className="card-subtitle">Skills Arsenal</p>
                    <p className="card-description">
                        Empower your divine weapons. Organize technologies, proficiency levels, and skill categories.
                    </p>
                    <div className="card-actions">
                        <button
                            className="mytho-btn mytho-btn-primary"
                            onClick={() => navigate('/admin/skills/new')}
                        >
                            <Plus size={18} /> Empower
                        </button>
                        <button
                            className="mytho-btn mytho-btn-ghost"
                            onClick={() => navigate('/admin/skills')}
                        >
                            View All <ArrowRight size={16} />
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminDashboard;
