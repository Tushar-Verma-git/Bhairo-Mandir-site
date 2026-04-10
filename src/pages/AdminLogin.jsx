import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { hashPassword, setSecureSession, checkLockoutStatus, registerFailedAttempt, resetAttempts } from '../utils/security';
import './AdminLogin.css';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { adminCredentials, updateAdminCredentials, language, t } = useContext(DataContext);

    // Multi-stage Recovery States
    const [view, setView] = useState('login'); // 'login' | 'email' | 'otp' | 'reset'
    const [recoveryEmail, setRecoveryEmail] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState('');
    const [enteredOtp, setEnteredOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        // 1. Check Rate Limit
        const lockoutMins = checkLockoutStatus();
        if (lockoutMins > 0) {
            setError(language === 'en' ? `Too many attempts. Locked out for ${lockoutMins} minutes.` : `बहुत सारी कोशिशें। ${lockoutMins} मिनट के लिए लॉक किया गया।`);
            return;
        }

        // 2. Hash Password natively
        const hashedAttempt = await hashPassword(password);

        // 3. Check Credentials
        // Fallback backward compatibility in case they haven't upgraded yet (length 64 = sha256 hex)
        const isLegacyMatch = password === adminCredentials.password && adminCredentials.password.length !== 64;
        const isHashMatch = hashedAttempt === adminCredentials.password;

        if (username === adminCredentials.username && (isHashMatch || isLegacyMatch)) {
            resetAttempts();
            setSecureSession();
            navigate('/admin/dashboard');
        } else {
            const remaining = registerFailedAttempt();
            if (remaining <= 0) {
                setError(language === 'en' ? 'Too many failed attempts. You are locked out.' : 'बहुत सारे असफल प्रयास। आप लॉक हैं।');
            } else {
                setError(language === 'en' ? `Invalid credentials. ${remaining} attempts left.` : `अमान्य क्रेडेंशियल्स। ${remaining} प्रयास बचे हैं।`);
            }
        }
    };

    const handleSendOtp = (e) => {
        e.preventDefault();
        setError('');
        if (recoveryEmail === adminCredentials.email) {
            const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
            setGeneratedOtp(otpCode);
            // Simulate EmailJS
            alert(`[SIMULATED EMAIL DISPATCH]\n\nTo: ${recoveryEmail}\n\nYour Temple Admin OTP is: ${otpCode}\n\n(In production with VITE_EMAILJS_PUBLIC_KEY, this would be a real email.)`);
            setView('otp');
        } else {
            setError(language === 'en' ? 'Unrecognized recovery email address.' : 'अमान्य रिकवरी ईमेल पता।');
        }
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setError('');
        if (enteredOtp === generatedOtp) {
            setView('reset');
        } else {
            setError(language === 'en' ? 'Invalid OTP code.' : 'अमान्य ओटीपी कोड।');
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        if (newPassword === confirmPassword) {
            const newHash = await hashPassword(newPassword);
            updateAdminCredentials({ ...adminCredentials, password: newHash });
            alert(language === 'en' ? "Password successfully reset! Please login." : "पासवर्ड सफलतापूर्वक रीसेट किया गया! कृपया लॉगिन करें।");
            setView('login');
            setNewPassword('');
            setConfirmPassword('');
            setEnteredOtp('');
            setGeneratedOtp('');
            setRecoveryEmail('');
        } else {
            setError(language === 'en' ? 'Passwords do not match.' : 'पासवर्ड मेल नहीं खाते।');
        }
    };

    return (
        <div className="admin-login-container fade-in">
            <div className="login-card">
                <h2>{language === 'en' ? 'Admin Portal' : 'एडमिन पोर्टल'}</h2>
                <p className="login-subtitle">{language === 'en' ? 'Secure access to temple management' : 'मंदिर प्रबंधन के लिए सुरक्षित पहुंच'}</p>

                {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

                {view === 'login' && (
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label>{language === 'en' ? 'Username' : 'उपयोगकर्ता नाम'}</label>
                            <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
                        </div>
                        <div className="form-group" style={{ position: 'relative' }}>
                            <label>{language === 'en' ? 'Password' : 'पासवर्ड'}</label>
                            <input type={showPassword ? "text" : "password"} className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '38px', cursor: 'pointer', color: 'var(--text-light)', fontSize: '1.1rem' }}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>
                        <button type="submit" className="btn btn-primary btn-full">{language === 'en' ? 'Login' : 'लॉगिन'}</button>
                        <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                            <span style={{ color: 'var(--saffron)', cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem' }} onClick={() => { setView('email'); setError(''); }}>
                                {language === 'en' ? 'Forgot Password?' : 'पासवर्ड भूल गए?'}
                            </span>
                        </div>
                    </form>
                )}

                {view === 'email' && (
                    <form onSubmit={handleSendOtp}>
                        <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Enter your registered admin email address to receive a validation code.</p>
                        <div className="form-group">
                            <label>Recovery Email</label>
                            <input type="email" className="form-control" value={recoveryEmail} onChange={(e) => setRecoveryEmail(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full">{language === 'en' ? 'Send OTP' : 'ओटीपी भेजें'}</button>
                        <div style={{ marginTop: '1rem' }}>
                            <span style={{ color: 'var(--text-light)', cursor: 'pointer', fontSize: '0.9rem', textDecoration: 'underline' }} onClick={() => { setView('login'); setError(''); }}>Back to Login</span>
                        </div>
                    </form>
                )}

                {view === 'otp' && (
                    <form onSubmit={handleVerifyOtp}>
                        <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>We simulated sending a 6-digit OTP to your email. Enter it below.</p>
                        <div className="form-group">
                            <label>6-Digit OTP</label>
                            <input type="text" className="form-control" maxLength="6" value={enteredOtp} onChange={(e) => setEnteredOtp(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full">Verify Code</button>
                    </form>
                )}

                {view === 'reset' && (
                    <form onSubmit={handleResetPassword}>
                        <div className="form-group">
                            <label>New Password</label>
                            <input type="password" className="form-control" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input type="password" className="form-control" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full">Reset Secure Password</button>
                    </form>
                )}

                {view === 'login' && (
                    <div style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                        <p>Demo credentials: admin / admin123 (Secured via SHA-256)</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminLogin;
