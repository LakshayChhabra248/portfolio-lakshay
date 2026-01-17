import { useState } from 'react';
import type { CSSProperties, FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Droplets, Flame, Wind, Zap, Activity, Palette, Power } from 'lucide-react';
import './YantraControl.css';

type Theme = 'agni' | 'jal' | 'vayu' | 'akasha';

interface VajraSettings {
    enabled: boolean;
    frequency: 'low' | 'medium' | 'high' | 'chaos';
    color: string;
}

interface YantraControlProps {
    vajraSettings?: VajraSettings;
    onVajraChange?: (settings: VajraSettings) => void;
}

const YantraControl: FC<YantraControlProps> = ({ vajraSettings, onVajraChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTheme, setCurrentTheme] = useState<Theme>('agni');
    const [activeTab, setActiveTab] = useState<'theme' | 'vajra'>('theme');

    const themes = [
        { id: 'agni', name: 'Agni', color: '#ff4500', icon: <Flame size={16} /> },
        { id: 'jal', name: 'Jal', color: '#00ffff', icon: <Droplets size={16} /> },
        { id: 'vayu', name: 'Vayu', color: '#00ff7f', icon: <Wind size={16} /> },
        { id: 'akasha', name: 'Akasha', color: '#9d00ff', icon: <Zap size={16} /> },
    ];

    const frequencies = ['low', 'medium', 'high', 'chaos'];
    const vajraColors = ['#00bfff', '#ffd700', '#ff0033', '#9d00ff', '#ffffff'];

    const handleThemeChange = (themeId: Theme) => {
        setCurrentTheme(themeId);
        document.documentElement.style.setProperty('--active-realm-color', `var(--theme-${themeId})`);

        if (themeId === 'jal') {
            document.documentElement.style.setProperty('--color-agni', 'var(--theme-jal)');
        } else if (themeId === 'vayu') {
            document.documentElement.style.setProperty('--color-agni', 'var(--theme-vayu)');
        } else if (themeId === 'akasha') {
            document.documentElement.style.setProperty('--color-agni', 'var(--theme-akasha)');
        } else {
            document.documentElement.style.setProperty('--color-agni', '#ff4500');
        }
    };

    const updateVajra = (updates: Partial<VajraSettings>) => {
        if (onVajraChange && vajraSettings) {
            onVajraChange({ ...vajraSettings, ...updates });
        }
    };

    return (
        <div className="yantra-control-container">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="yantra-options"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    >
                        {/* Tab Switcher */}
                        <div className="yantra-tabs">
                            <button
                                className={`yantra-tab ${activeTab === 'theme' ? 'active' : ''}`}
                                onClick={() => setActiveTab('theme')}
                            >
                                Theme
                            </button>
                            <button
                                className={`yantra-tab ${activeTab === 'vajra' ? 'active' : ''}`}
                                onClick={() => setActiveTab('vajra')}
                            >
                                Vajra
                            </button>
                        </div>

                        {activeTab === 'theme' ? (
                            <div className="yantra-grid">
                                {themes.map((theme) => (
                                    <button
                                        key={theme.id}
                                        className={`yantra-option ${currentTheme === theme.id ? 'active' : ''}`}
                                        onClick={() => handleThemeChange(theme.id as Theme)}
                                        style={{ '--option-color': theme.color } as CSSProperties}
                                    >
                                        {theme.icon}
                                        <span className="tooltip">{theme.name}</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="vajra-controls">
                                {/* Power Toggle */}
                                <div className="vajra-row">
                                    <span className="vajra-label"><Power size={14} /> Power</span>
                                    <button
                                        className={`vajra-toggle-btn ${vajraSettings?.enabled ? 'active' : ''}`}
                                        onClick={() => updateVajra({ enabled: !vajraSettings?.enabled })}
                                    >
                                        {vajraSettings?.enabled ? 'ON' : 'OFF'}
                                    </button>
                                </div>

                                {/* Frequency */}
                                <div className="vajra-row">
                                    <span className="vajra-label"><Activity size={14} /> Rate</span>
                                    <select
                                        value={vajraSettings?.frequency}
                                        onChange={(e) => updateVajra({ frequency: e.target.value as any })}
                                        className="vajra-select"
                                    >
                                        {frequencies.map(f => (
                                            <option key={f} value={f}>{f.toUpperCase()}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Color */}
                                <div className="vajra-row">
                                    <span className="vajra-label"><Palette size={14} /> Color</span>
                                    <div className="vajra-colors">
                                        {vajraColors.map(c => (
                                            <button
                                                key={c}
                                                className={`vajra-color-dot ${vajraSettings?.color === c ? 'active' : ''}`}
                                                style={{ backgroundColor: c }}
                                                onClick={() => updateVajra({ color: c })}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                className={`yantra-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
            >
                <Settings size={28} />
            </motion.button>
        </div>
    );
};

export default YantraControl;
