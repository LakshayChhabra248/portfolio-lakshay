import { useState, Fragment } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import PageTransition from './components/layout/PageTransition';
import SamsaraPortal from './components/common/SamsaraPortal';
import AgniPreloader from './components/layout/AgniPreloader';
import { MantraProvider } from './components/mythos/MantraSystem';
import SmoothScroll from './components/common/SmoothScroll';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/layout/AdminRoute';
import AdminLayout from './components/layout/AdminLayout';
import AdminProjects from './pages/admin/AdminProjects';
import AdminProjectForm from './pages/admin/AdminProjectForm';
import AdminSkills from './pages/admin/AdminSkills';
import AdminSkillForm from './pages/admin/AdminSkillForm';
import './App.css';

import CustomCursor from './components/common/CustomCursor';

// Wrapper to conditionally render layout elements
const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  // Admin pages handle their own layout
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isLoginPage || isAdminPage) {
    return (
      <>
        {(isLoginPage || isAdminPage) && <CustomCursor />}
        {children}
      </>
    );
  }

  return (
    <SmoothScroll>
      <MainLayout>
        {children}
      </MainLayout>
    </SmoothScroll>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <AnimatePresence mode="wait">
      <Fragment key={location.pathname}>
        {!isLoginPage && <SamsaraPortal />}
        {isLoginPage ? (
          <Routes location={location}>
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        ) : (
          <PageTransition>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/about" element={<AboutPage />} />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }>
                <Route index element={<AdminDashboard />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="projects/new" element={<AdminProjectForm />} />
                <Route path="projects/edit/:id" element={<AdminProjectForm />} />
                <Route path="skills" element={<AdminSkills />} />
                <Route path="skills/new" element={<AdminSkillForm />} />
                <Route path="skills/edit/:id" element={<AdminSkillForm />} />
              </Route>
            </Routes>
          </PageTransition>
        )}
      </Fragment>
    </AnimatePresence>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <MantraProvider>
      <AnimatePresence>
        {isLoading && <AgniPreloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      {!isLoading && (
        <Router>
          <LayoutWrapper>
            <AnimatedRoutes />
          </LayoutWrapper>
        </Router>
      )}
    </MantraProvider>
  );
}

export default App;
