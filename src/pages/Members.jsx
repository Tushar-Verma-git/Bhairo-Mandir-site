import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import './Members.css';

const Members = () => {
    const { members, language, t } = useContext(DataContext);

    // Desired display order for roles based on user request
    const roleOrder = [
        "Pradhan",
        "vice Pradhan",
        "Mahanantri",
        "mantri",
        "Treasurer",
        "Assistent Treasurer",
        "Prachar Mantri",
        "Legal Advisor",
        "Media Prabhari",
        "Members"
    ];

    // Sort members based on role hierarchy
    const sortedMembers = [...(members || [])].sort((a, b) => {
        let indexA = roleOrder.indexOf(a.role);
        let indexB = roleOrder.indexOf(b.role);
        if (indexA === -1) indexA = 999;
        if (indexB === -1) indexB = 999;
        return indexA - indexB;
    });

    return (
        <div className="members-page">
            <header className="members-header fade-in">
                <h1>{t('sections.members')}</h1>
                <p>{language === 'en' ? 'Meet the dedicated members who manage and serve the Bhairo Mandir.' : 'भैरो मंदिर का प्रबंधन और सेवा करने वाले समर्पित सदस्यों से मिलें।'}</p>
            </header>
            
            <section className="members-grid-container">
                {sortedMembers.length === 0 ? (
                    <p className="no-members-msg">{language === 'en' ? 'No members currently added.' : 'वर्तमान में कोई सदस्य नहीं जोड़ा गया है।'}</p>
                ) : (
                    <div className="members-grid">
                        {sortedMembers.map((member) => (
                            <div key={member.id} className="member-card slide-up">
                                <div className="member-photo-wrapper">
                                    <img 
                                        src={member.photo || '/src/assets/shiva_statue.png'} 
                                        alt={member.name} 
                                        className="member-photo" 
                                    />
                                </div>
                                <div className="member-info">
                                    <h3 className="member-name">{member.name[language] || member.name.en || member.name}</h3>
                                    <span className="member-role">{member.role[language] || member.role.en || member.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Members;
