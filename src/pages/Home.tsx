import Hero from '../sections/Hero';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

const Home = () => {
    return (
        <div style={{ padding: 0 }}>
            <Hero />
            <Skills />
            <Projects />
            <Contact />
        </div>
    );
};

export default Home;
