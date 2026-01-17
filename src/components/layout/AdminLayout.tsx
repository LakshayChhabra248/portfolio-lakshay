import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    Zap,
    LogOut,
    Menu,
    X,
    ExternalLink
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import './AdminLayout.css';

const AdminLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Logout Failed", error);
        }
    };

    const navItems = [
        { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} />, end: true },
        { name: 'Projects', path: '/admin/projects', icon: <Briefcase size={20} />, end: false },
        { name: 'Skills', path: '/admin/skills', icon: <Zap size={20} />, end: false },
    ];

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-title">Divine Arsenal</div>
                    <div className="text-xs text-[var(--color-text-secondary)] mt-1">Admin Portal</div>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <NavLink to="/" className="sidebar-link">
                        <ExternalLink size={20} />
                        <span>View Site</span>
                    </NavLink>
                    <button onClick={handleLogout} className="sidebar-link w-full text-left">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Toggle */}
            <button
                className="admin-mobile-toggle md:hidden"
                onClick={() => setSidebarOpen(!isSidebarOpen)}
            >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Main Content */}
            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
