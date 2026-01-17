import { useState } from 'react';
import { Mail, MapPin, Phone, Send, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import MythoCard from '../components/common/MythoCard';
import MythoButton from '../components/common/MythoButton';
import { useMantra } from '../components/mythos/MantraSystem';
import './Contact.css';

const Contact = () => {
    const { playClick, playHover } = useMantra();
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formState.name) newErrors.name = "Identity required.";
        if (!formState.email.includes('@')) newErrors.email = "Invalid frequency.";
        if (!formState.message) newErrors.message = "The scroll is empty.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        playClick();
        if (!validate()) return;

        setStatus('sending');
        // Mock transmission
        setTimeout(() => {
            setStatus('success');
            setFormState({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 3000); // Reset after 3s
        }, 2000);
    };

    return (
        <section id="contact" className="contact-section">
            <motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <div className="header-decoration">
                    <span className="rune">ᚨ</span>
                    <span className="line"></span>
                    <span className="rune">ᛟ</span>
                </div>
                <h2 className="section-title glitch-text" data-text="Connect">Connect</h2>
                <p className="section-subtitle">Send a signal through the void.</p>
            </motion.div>

            <div className="contact-container">
                <div className="contact-grid">
                    {/* Contact Info Cards */}
                    <div className="contact-info">
                        <MythoCard className="info-card" delay={0.1}>
                            <Mail className="card-icon" />
                            <h3>Digital Signal</h3>
                            <p>lakshaychhabra248@gmail.com</p>
                        </MythoCard>

                        <MythoCard className="info-card" delay={0.2}>
                            <Phone className="card-icon" />
                            <h3>Voice Link</h3>
                            <p>+91 90506 48248</p>
                        </MythoCard>

                        <MythoCard className="info-card" delay={0.3}>
                            <MapPin className="card-icon" />
                            <h3>Base Coordinates</h3>
                            <p>New Delhi, India</p>
                        </MythoCard>
                    </div>

                    {/* Chitragupta Form */}
                    <motion.div
                        className="contact-form-wrapper"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <MythoCard className="form-card">
                            <form onSubmit={handleSubmit} className={`chitragupta-form ${status}`}>
                                {status === 'success' ? (
                                    <motion.div
                                        className="success-message"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                    >
                                        <Sparkles size={48} className="success-icon" />
                                        <h3>Transmission Complete</h3>
                                        <p>Your signal has echoed through the cosmos.</p>
                                    </motion.div>
                                ) : (
                                    <>
                                        <h3><span className="golden-text">Chitragupta</span> Protocol</h3>

                                        <div className="form-group">
                                            <label>Identity Name</label>
                                            <input
                                                type="text"
                                                className={errors.name ? 'error' : ''}
                                                value={formState.name}
                                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                placeholder="Who seeks audience?"
                                            />
                                            {errors.name && <span className="error-msg"><AlertCircle size={12} /> {errors.name}</span>}
                                        </div>

                                        <div className="form-group">
                                            <label>Frequency Address</label>
                                            <input
                                                type="text"
                                                className={errors.email ? 'error' : ''}
                                                value={formState.email}
                                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                placeholder="Where to reply?"
                                            />
                                            {errors.email && <span className="error-msg"><AlertCircle size={12} /> {errors.email}</span>}
                                        </div>

                                        <div className="form-group">
                                            <label>The Scroll</label>
                                            <textarea
                                                className={errors.message ? 'error' : ''}
                                                value={formState.message}
                                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                                placeholder="Determine your intent..."
                                                rows={4}
                                            />
                                            {errors.message && <span className="error-msg"><AlertCircle size={12} /> {errors.message}</span>}
                                        </div>

                                        <MythoButton
                                            type="submit"
                                            className={`submit-btn ${status}`}
                                            disabled={status === 'sending'}
                                            onMouseEnter={playHover}
                                        >
                                            {status === 'sending' ? (
                                                <span className="loading-pulse">Transmitting...</span>
                                            ) : (
                                                <>Transmit <Send size={18} /></>
                                            )}
                                        </MythoButton>
                                    </>
                                )}
                            </form>
                        </MythoCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
