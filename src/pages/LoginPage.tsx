import { useState, useEffect } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    const ADMIN_EMAIL = "lakshaychhabra248@gmail.com";

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        if (searchParams.get('mode') === 'signup') {
            setIsSignUp(true);
        }
    }, [location]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            let userCredential;
            if (isSignUp) {
                userCredential = await createUserWithEmailAndPassword(auth, email, password);
                if (fullName) {
                    await updateProfile(userCredential.user, {
                        displayName: fullName
                    });
                }
            } else {
                userCredential = await signInWithEmailAndPassword(auth, email, password);
            }

            checkRedirect(userCredential.user);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Authentication failed. Please try again.');
        }
    };

    const handleGoogleLogin = async () => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            checkRedirect(result.user);
        } catch (err: any) {
            console.error(err);
            setError('Google Sign-In failed.');
        }
    };

    const checkRedirect = (user: any) => {
        if (user.email === ADMIN_EMAIL) {
            navigate('/admin');
        } else {
            navigate('/');
        }
    };

    return (
        <>
            {/* Full Screen Overlay */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.9)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                overflowY: 'auto'
            }}>
                {/* Login Form Container */}
                <div style={{
                    background: 'linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%)',
                    border: '3px solid #f59e0b',
                    borderRadius: '16px',
                    padding: '40px',
                    width: '100%',
                    maxWidth: '450px',
                    boxShadow: '0 0 60px rgba(245, 158, 11, 0.5), 0 25px 50px -12px rgba(0,0,0,0.8)',
                    position: 'relative'
                }}>
                    {/* Close Button */}
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            background: 'none',
                            border: 'none',
                            color: '#9ca3af',
                            cursor: 'pointer',
                            padding: '8px',
                            borderRadius: '50%',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.color = '#fff';
                            e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.color = '#9ca3af';
                            e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                    >
                        <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Header */}
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <h1 style={{
                            fontSize: '36px',
                            fontFamily: 'var(--font-heading)',
                            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: '8px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 'bold'
                        }}>
                            {isSignUp ? 'Join The Ranks' : 'CELESTIAL GATE'}
                        </h1>
                        <p style={{ color: '#9ca3af', fontSize: '14px' }}>
                            {isSignUp ? 'Create your profile to access the Divine Arsenal' : 'Authenticate to access the Divine Arsenal'}
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div style={{
                            marginBottom: '24px',
                            padding: '12px 16px',
                            backgroundColor: 'rgba(220, 38, 38, 0.1)',
                            border: '1px solid #dc2626',
                            borderRadius: '8px',
                            color: '#fca5a5',
                            fontSize: '14px',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}

                    {/* Google Sign In */}
                    <button
                        onClick={handleGoogleLogin}
                        type="button"
                        style={{
                            width: '100%',
                            marginBottom: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '12px',
                            backgroundColor: '#fff',
                            color: '#1f2937',
                            fontWeight: '600',
                            padding: '14px 20px',
                            borderRadius: '10px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '15px',
                            boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = '#f9fafb';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = '#fff';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.2)';
                        }}
                    >
                        <svg style={{ width: '20px', height: '20px', flexShrink: 0 }} viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        {isSignUp ? 'Sign up with Google' : 'Continue with Google'}
                    </button>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#374151' }}></div>
                        <span style={{ color: '#6b7280', fontSize: '13px', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '0.05em' }}>Or</span>
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#374151' }}></div>
                    </div>

                    {/* Email/Password Form */}
                    <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {isSignUp && (
                            <div className="fade-in">
                                <label style={{
                                    display: 'block',
                                    color: '#d1d5db',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    marginBottom: '8px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    style={{
                                        width: '100%',
                                        backgroundColor: '#111',
                                        border: '2px solid #374151',
                                        color: '#fff',
                                        padding: '14px 16px',
                                        borderRadius: '8px',
                                        outline: 'none',
                                        fontSize: '15px',
                                        transition: 'border-color 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    placeholder="Enter your name"
                                    required={isSignUp}
                                    onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                                    onBlur={(e) => e.currentTarget.style.borderColor = '#374151'}
                                />
                            </div>
                        )}

                        <div>
                            <label style={{
                                display: 'block',
                                color: '#d1d5db',
                                fontSize: '14px',
                                fontWeight: '600',
                                marginBottom: '8px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%',
                                    backgroundColor: '#111',
                                    border: '2px solid #374151',
                                    color: '#fff',
                                    padding: '14px 16px',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '15px',
                                    transition: 'border-color 0.2s',
                                    boxSizing: 'border-box'
                                }}
                                placeholder="keeper@example.com"
                                required
                                onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                                onBlur={(e) => e.currentTarget.style.borderColor = '#374151'}
                            />
                        </div>

                        <div>
                            <label style={{
                                display: 'block',
                                color: '#d1d5db',
                                fontSize: '14px',
                                fontWeight: '600',
                                marginBottom: '8px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%',
                                    backgroundColor: '#111',
                                    border: '2px solid #374151',
                                    color: '#fff',
                                    padding: '14px 16px',
                                    borderRadius: '8px',
                                    outline: 'none',
                                    fontSize: '15px',
                                    transition: 'border-color 0.2s',
                                    boxSizing: 'border-box'
                                }}
                                placeholder="••••••••"
                                required
                                onFocus={(e) => e.currentTarget.style.borderColor = '#f59e0b'}
                                onBlur={(e) => e.currentTarget.style.borderColor = '#374151'}
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                color: '#000',
                                fontWeight: 'bold',
                                padding: '16px 20px',
                                borderRadius: '10px',
                                border: 'none',
                                cursor: 'pointer',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                fontSize: '15px',
                                marginTop: '8px',
                                boxShadow: '0 4px 14px rgba(217, 119, 6, 0.5)',
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(217, 119, 6, 0.6)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 14px rgba(217, 119, 6, 0.5)';
                            }}
                        >
                            {isSignUp ? 'Create Account' : 'Unlock Arsenal'}
                        </button>
                    </form>

                    {/* Toggle Mode */}
                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                        <p style={{ color: '#9ca3af', fontSize: '14px' }}>
                            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                            <button
                                onClick={() => setIsSignUp(!isSignUp)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#f59e0b',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    textDecoration: 'underline',
                                    padding: 0
                                }}
                            >
                                {isSignUp ? 'Login' : 'Sign Up'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LoginPage;
