import { useState, useEffect } from 'react';
import { Github, Linkedin, Instagram } from 'lucide-react';
import './DharmachakraFooter.css';

const sutras = [
    "Code is the poetry of a better reality.",
    "The mind is everything; what you think you become. - Buddha",
    "Automation is the ultimate liberation.",
    "In the void of data, we build structures of light.",
    "Karma is the ultimate version control.",
    "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",
    "The compiler never lies, only the programmer.",
];

const DharmachakraFooter = () => {
    const [quote, setQuote] = useState("");

    useEffect(() => {
        setQuote(sutras[Math.floor(Math.random() * sutras.length)]);
    }, []);

    return (
        <footer className="dharmachakra-footer">
            <div className="chakra-container">
                <div className="chakra-wheel">☸</div>
            </div>

            <div className="footer-content">
                <div className="sutra-box">
                    <p>"{quote}"</p>
                </div>

                <div className="social-links-footer">
                    <a href="https://github.com/LakshayChhabra248" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Github">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/lakshay-chhabra-ai-innovator/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                        <Linkedin size={20} />
                    </a>
                    <a href="https://www.instagram.com/lakshaychhabra248/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                        <Instagram size={20} />
                    </a>
                </div>

                <div className="copyright">
                    <p>© 2026 Lakshay Chhabra. Forged in Divine Fire.</p>
                </div>
            </div>
        </footer>
    );
};

export default DharmachakraFooter;
