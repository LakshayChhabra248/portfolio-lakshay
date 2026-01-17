import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Scroll, Shield, Zap, LogOut, LayoutDashboard } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Magnetic from '../common/Magnetic';
import { useMantra } from '../mythos/MantraSystem';
import MythoButton from '../common/MythoButton';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';
import './Navbar.css';

const Navbar = () => {
    // ... (keep existing hooks)
    const { playHover, playClick } = useMantra();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser, isAdmin } = useAuth();
    const profileRef = useRef<HTMLDivElement>(null);
    const [imgError, setImgError] = useState(false);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setIsProfileOpen(false);
            setIsMobileMenuOpen(false);
            navigate('/');
        } catch (error) {
            console.error("Logout Failed", error);
        }
    };

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Ranbhoomi', path: '/', icon: <Sparkles size={18} /> },
        { name: 'Astras', path: '/skills', icon: <Zap size={18} /> },
        { name: 'Vijayas', path: '/projects', icon: <Shield size={18} /> },
        { name: 'Gatha', path: '/about', icon: <Scroll size={18} /> },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <span className="logo-icon">☸</span>
                    <span className="logo-text">LAKSHAY</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-menu">
                    {navLinks.map((link) => (
                        <Magnetic key={link.name}>
                            <Link
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                                onMouseEnter={playHover}
                                onClick={playClick}
                            >
                                <span className="nav-icon">{link.icon}</span>
                                <span className="nav-text">{link.name}</span>
                            </Link>
                        </Magnetic>
                    ))}
                    <Magnetic>
                        <div onMouseEnter={playHover} onClick={playClick}>
                            <MythoButton href="#contact">
                                Initiate
                            </MythoButton>
                        </div>
                    </Magnetic>

                    {/* Auth Section */}
                    {currentUser ? (
                        <div className="nav-profile-container" ref={profileRef}>
                            <Magnetic>
                                <button
                                    className="nav-profile-btn"
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                >
                                    {currentUser.photoURL && !imgError ? (
                                        <img
                                            src={currentUser.photoURL}
                                            alt="Profile"
                                            className="nav-avatar"
                                            onError={() => setImgError(true)}
                                        />
                                    ) : (
                                        <div className="nav-avatar-fallback">
                                            {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </button>
                            </Magnetic>

                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        className="profile-dropdown"
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="dropdown-header">
                                            <p className="user-name">{currentUser.displayName || 'User'}</p>
                                            <p className="user-email">{currentUser.email}</p>
                                        </div>
                                        <div className="dropdown-divider" />
                                        {isAdmin && (
                                            <Link
                                                to="/admin"
                                                className="dropdown-item"
                                                onClick={() => setIsProfileOpen(false)}
                                            >
                                                <LayoutDashboard size={16} />
                                                <span>Dashboard</span>
                                            </Link>
                                        )}
                                        <button onClick={handleLogout} className="dropdown-item logout">
                                            <LogOut size={16} />
                                            <span>Logout</span>
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="nav-auth-buttons">
                            <Magnetic>
                                <Link to="/login" className="nav-link-auth">
                                    Login
                                </Link>
                            </Magnetic>
                            <Magnetic>
                                <Link to="/login?mode=signup" className="nav-btn-signup">
                                    Sign Up
                                </Link>
                            </Magnetic>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <Magnetic>
                    <button
                        className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </Magnetic>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && ( // Changed isOpen to isMobileMenuOpen
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        {navLinks.map((item) => ( // Changed navItems to navLinks
                            <Link
                                key={item.name}
                                to={item.path}
                                className="mobile-link"
                                onClick={() => setIsMobileMenuOpen(false)} // Changed setIsOpen to setIsMobileMenuOpen
                            >
                                <span className="nav-icon">{item.icon}</span>
                                {item.name}
                            </Link>
                        ))}
                        <Link to="/contact" className="mobile-cta" onClick={() => setIsMobileMenuOpen(false)}>Connect</Link>

                        {/* Mobile Auth */}
                        <div className="mobile-auth-section">
                            {currentUser ? (
                                <>
                                    <div className="mobile-user-info">
                                        {currentUser.photoURL ? (
                                            <img src={currentUser.photoURL} alt="Profile" className="mobile-avatar" />
                                        ) : (
                                            <div className="mobile-avatar-fallback">
                                                {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                        <div className="mobile-user-details">
                                            <span className="name">{currentUser.displayName || 'User'}</span>
                                            <span className="email">{currentUser.email}</span>
                                        </div>
                                    </div>
                                    {isAdmin && (
                                        <Link to="/admin" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>
                                            <LayoutDashboard size={18} /> Dashboard
                                        </Link>
                                    )}
                                    <button onClick={handleLogout} className="mobile-link logout">
                                        <LogOut size={18} /> Logout
                                    </button>
                                </>
                            ) : (
                                <div className="mobile-auth-buttons">
                                    <Link to="/login" className="mobile-btn-login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/login?mode=signup" className="mobile-btn-signup" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
