import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import './Footer.css';

const Footer = () => {
    const { contactDetails, socialLinks, language, t } = useContext(DataContext);
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>{language === 'en' ? 'Bhairo Mandir' : 'भैरो मंदिर'}</h3>
                    <p className="devotional-quote">
                        {language === 'en' 
                            ? '"May the divine blessings of Lord Bhairo bring peace and prosperity to your life."' 
                            : '"भगवान भैरो का दिव्य आशीर्वाद आपके जीवन में शांति और समृद्धि लाए।"'}
                    </p>
                </div>
                <div className="footer-section">
                    <h4>{t('sections.contact')}</h4>
                    <p>{contactDetails.address[language] || contactDetails.address['en'] || contactDetails.address}</p>
                    <p>{language === 'en' ? 'Phone' : 'फोन'}: {contactDetails.phone}</p>
                    <p>{language === 'en' ? 'Email' : 'ईमेल'}: {contactDetails.email}</p>
                </div>
                <div className="footer-section">
                    <h4>{t('sections.follow')}</h4>
                    <div className="social-links">
                        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                        <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} {language === 'en' ? 'Bhairo Mandir' : 'भैरो मंदिर'}. {t('footer.rights')}.</p>
            </div>
        </footer>
    );
};

export default Footer;
