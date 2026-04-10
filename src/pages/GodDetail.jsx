import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import { FaPlay, FaPause, FaStop } from 'react-icons/fa';
import { playSpeech, pauseSpeech, resumeSpeech, stopSpeech } from '../utils/tts';

const GodDetail = () => {
    const { id } = useParams();
    const { gods, language } = useContext(DataContext);
    const god = gods.find(g => g.id === id);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // Stop audio immediately if component unmounts (e.g. clicking Back to Home)
    useEffect(() => {
        return () => stopSpeech();
    }, []);

    if (!god) return <div className="section-container">God not found</div>;

    const prayerTextEn = `Mantra. ${god.mantra.en}. Experience the divine presence and spiritual blessings of ${god.name.en}. This deity is a source of strength, peace, and eternal guidance for all devotees who visit the Bhairo Mandir.`;
    const prayerTextHi = `मंत्र। ${god.mantra.hi}. ${god.name.hi} की दिव्य उपस्थिति और आध्यात्मिक आशीर्वाद का अनुभव करें। यह देवता भैरो मंदिर में आने वाले सभी भक्तों के लिए शक्ति, शांति और शाश्वत मार्गदर्शन का स्रोत हैं।`;

    const handlePlay = () => {
        if (isPaused) {
            resumeSpeech();
            setIsPaused(false);
            setIsPlaying(true);
        } else {
            const textToRead = language === 'en' ? prayerTextEn : prayerTextHi;
            playSpeech(textToRead, language, () => {
                setIsPlaying(false);
                setIsPaused(false);
            });
            setIsPlaying(true);
            setIsPaused(false);
        }
    };

    const handlePause = () => {
        pauseSpeech();
        setIsPaused(true);
        setIsPlaying(false);
    };

    const handleStop = () => {
        stopSpeech();
        setIsPlaying(false);
        setIsPaused(false);
    };

    return (
        <div className="god-detail-page fade-in section-container" style={{ paddingTop: '8rem' }}>
            <Link to="/" className="btn btn-outline-sm" style={{ marginBottom: '2rem', display: 'inline-block' }}>
                {language === 'en' ? '← Back to Home' : '← वापस मुख्य पृष्ठ पर'}
            </Link>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '3rem', alignItems: 'start' }}>
                <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-hover)' }}>
                    <img src={god.image} alt={god.name[language] || god.name.en} style={{ width: '100%', display: 'block' }} />
                </div>
                <div>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--maroon)' }}>{god.name[language] || god.name.en}</h1>
                    <p style={{ fontSize: '1.8rem', fontStyle: 'italic', color: 'var(--saffron-dark)', marginBottom: '1.5rem' }}>
                        "{god.mantra[language] || god.mantra.en}"
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'rgba(255,106,0,0.05)', padding: '1rem', borderRadius: '8px', alignItems: 'center' }}>
                        <span style={{ fontWeight: '500', color: 'var(--maroon)' }}>{language === 'en' ? 'Listen to Prayer:' : 'प्रार्थना सुनें:'}</span>
                        {!isPlaying ? (
                            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handlePlay}>
                                <FaPlay /> {language === 'en' ? (isPaused ? 'Resume' : 'Play') : (isPaused ? 'जारी रखें' : 'चलाएं')}
                            </button>
                        ) : (
                            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={handlePause}>
                                <FaPause /> {language === 'en' ? 'Pause' : 'रोकें'}
                            </button>
                        )}
                        {(isPlaying || isPaused) && (
                            <button className="btn" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffebee', color: 'var(--maroon)' }} onClick={handleStop}>
                                <FaStop /> {language === 'en' ? 'Stop' : 'बंद करें'}
                            </button>
                        )}
                    </div>

                    <div style={{ padding: '2rem', background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-soft)' }}>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                            {language === 'en' 
                                ? `Experience the divine presence and spiritual blessings of ${god.name.en}. This deity is a source of strength, peace, and eternal guidance for all devotees who visit the Bhairo Mandir.`
                                : `${god.name.hi} की दिव्य उपस्थिति और आध्यात्मिक आशीर्वाद का अनुभव करें। यह देवता भैरो मंदिर में आने वाले सभी भक्तों के लिए शक्ति, शांति और शाश्वत मार्गदर्शन का स्रोत हैं।`}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GodDetail;
