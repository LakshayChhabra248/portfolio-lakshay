import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AgniPreloader from '../layout/AgniPreloader';

const AdminRoute = ({ children }: { children: ReactNode }) => {
    const { currentUser, loading, isAdmin } = useAuth();

    if (loading) {
        return <AgniPreloader onComplete={() => { }} />; // Or a simpler loading spinner if preloader is too much
    }

    if (!currentUser || !isAdmin) {
        return <Navigate to="/" />;
    }

    return children;
};

export default AdminRoute;
