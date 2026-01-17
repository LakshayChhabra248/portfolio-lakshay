import { useEffect } from 'react';

const ScrollThemeController = () => {
    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('section');
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    let color = 'var(--color-agni)'; // Default (Hero)

                    if (section.id === 'skills') color = 'var(--color-vajra)';
                    else if (section.id === 'projects') color = 'var(--color-gold)';
                    else if (section.id === 'contact') color = 'var(--color-rakta)';

                    document.documentElement.style.setProperty('--active-realm-color', color);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return null;
};

export default ScrollThemeController;
