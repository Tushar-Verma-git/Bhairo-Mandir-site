import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { DataContext } from '../context/DataContext';
import './Navbar.css';

const Navbar = () => {
    const { language, setLanguage, t } = useContext(DataContext);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'hi' : 'en');
    };
    
    const closeMenu = () => setIsMobileMenuOpen(false);
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    {language === 'en' ? 'Bhairo Mandir' : 'भैरो मंदिर'}
                </Link>
                <div className="menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </div>
                <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                    <li className="nav-item"><Link to="/" className="nav-links" onClick={closeMenu}>{t('nav.home')}</Link></li>
                    <li className="nav-item"><a href="/#about" className="nav-links" onClick={closeMenu}>{t('nav.about')}</a></li>
                    <li className="nav-item"><a href="/#gods" className="nav-links" onClick={closeMenu}>{t('nav.gods')}</a></li>
                    <li className="nav-item"><a href="/#gallery" className="nav-links" onClick={closeMenu}>{t('nav.gallery')}</a></li>
                    <li className="nav-item"><a href="/#events" className="nav-links" onClick={closeMenu}>{t('nav.events')}</a></li>
                    <li className="nav-item"><Link to="/members" className="nav-links" onClick={closeMenu}>{t('nav.members')}</Link></li>
                    <li className="nav-item"><a href="/#contact" className="nav-links" onClick={closeMenu}>{t('nav.contact')}</a></li>
                    <li className="nav-item">
                        <Link to="/admin" className="nav-links admin-link" onClick={closeMenu}>
                            {t('nav.admin')}
                        </Link>
                    </li>
                    <li className="nav-item">
                        <button onClick={() => { toggleLanguage(); closeMenu(); }} className="lang-toggle">
                            {language === 'en' ? 'हिन्दी' : 'English'}
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
