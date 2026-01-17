import { useState } from 'react';
import Navbar from './Navbar';
import CustomCursor from '../common/CustomCursor';
import VajraLightning from '../mythos/VajraLightning';
import ParticleBackground from './ParticleBackground';
import AkashicGlyphs from './AkashicGlyphs';
import ScrollThemeController from '../common/ScrollThemeController';
import YantraControl from '../common/YantraControl';
import DharmachakraFooter from '../common/DharmachakraFooter';
import type { ReactNode, FC } from 'react';
import './MainLayout.css';

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
    const [vajraSettings, setVajraSettings] = useState({
        enabled: true,
        frequency: 'medium' as 'low' | 'medium' | 'high' | 'chaos',
        color: '#00bfff'
    });

    return (
        <div className="main-layout">
            <ScrollThemeController />
            <ParticleBackground />
            <AkashicGlyphs />
            <CustomCursor />
            <YantraControl
                vajraSettings={vajraSettings}
                onVajraChange={setVajraSettings}
            />
            <Navbar />

            {/* Ambient Background Elements */}
            <VajraLightning
                enabled={vajraSettings.enabled}
                frequency={vajraSettings.frequency}
                color={vajraSettings.color}
            />
            {/* Sync border color and visibility with settings */}
            <div
                className="vajra-border"
                style={{
                    '--color-vajra': vajraSettings.color,
                    display: vajraSettings.enabled ? 'block' : 'none'
                } as any}
            ></div>
            <div className="ambient-fog"></div>

            <main className="content-wrapper">
                {children}
            </main>

            <DharmachakraFooter />
        </div>
    );
};

export default MainLayout;
