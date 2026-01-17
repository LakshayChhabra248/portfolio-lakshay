import { ArrowLeft } from 'lucide-react';
import MythoButton from '../components/common/MythoButton';
import Contact from '../sections/Contact';

const ContactPage = () => {
    return (
        <div style={{ paddingTop: '4rem' }}>
            <div className="container" style={{ padding: '0 2rem' }}>
                <MythoButton to="/" style={{ marginTop: '2rem' }} variant="ghost">
                    <ArrowLeft size={20} /> Return to Ranbhoomi
                </MythoButton>
            </div>
            <Contact />
        </div>
    );
};

export default ContactPage;
