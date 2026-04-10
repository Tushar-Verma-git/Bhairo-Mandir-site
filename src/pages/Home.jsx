import React, { useState, useEffect, useContext, useRef } from 'react';
import { FaPlay, FaPause, FaChevronRight } from 'react-icons/fa';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import bhairoHero from '../assets/bhairav_home.jpg';
import './Home.css';

const Home = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const { schedule, gods, events, gallery, about, homeContent, language, t, heroPhoto } = useContext(DataContext);

    // Parallax motion values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 25, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [8, -8]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-8, 8]), springConfig);
    const { scrollY } = useScroll();
    const idolY = useTransform(scrollY, [0, 500], [0, -120]);
    const idolScale = useTransform(scrollY, [0, 500], [1, 0.88]);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        mouseX.set(clientX - window.innerWidth / 2);
        mouseY.set(clientY - window.innerHeight / 2);
    };

    useEffect(() => {
        audioRef.current = new Audio('/src/assets/temple-bell.mp3');
        audioRef.current.volume = 0.2;
        audioRef.current.loop = true;
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (audioRef.current) audioRef.current.pause();
        };
    }, []);

    const toggleAudio = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log('Audio failed:', e));
        }
        setIsPlaying(!isPlaying);
    };

    // Fire + gold particles
    const particles = useRef([...Array(30)].map((_, i) => ({
        w: Math.random() * 5 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        dur: Math.random() * 6 + 4,
        color: i % 3 === 0 ? '#FF4500' : i % 3 === 1 ? '#FF8C00' : '#FFD700',
    }))).current;

    const petals = useRef([...Array(12)].map(() => ({
        startX: Math.random() * 100,
        dx: Math.random() * 200 - 100,
        dur: Math.random() * 5 + 5,
        delay: Math.random() * 10,
        size: Math.random() * 18 + 10,
    }))).current;

    // Diya flame positions
    const diyas = useRef([
        { left: '10%', bottom: '8%' },
        { left: '20%', bottom: '5%' },
        { left: '75%', bottom: '6%' },
        { left: '88%', bottom: '9%' },
    ]).current;

    return (
        <div className="home-container">
            {/* ===== 3D Hero Section ===== */}
            <section className="hero3d-section" onMouseMove={handleMouseMove}>

                {/* Background gradient */}
                <div className="hero3d-bg">
                    <div className="hero3d-gradient" />
                    {/* Fire + gold particles */}
                    <div className="hero3d-particles">
                        {particles.map((p, i) => (
                            <motion.div
                                key={i}
                                className="hero3d-particle"
                                style={{ width: p.w, height: p.w, left: p.left + '%', top: p.top + '%', background: p.color }}
                                animate={{ y: [0, -100, 0], opacity: [0.1, 0.8, 0.1] }}
                                transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 3 }}
                            />
                        ))}
                    </div>
                </div>

                {/* Blurred background idol */}
                <div className="hero3d-blur-bg">
                    <img src={heroPhoto || bhairoHero} alt="" />
                </div>

                {/* Full Moon glow */}
                <div className="hero3d-moon" />

                {/* Wolf-eye amber orbs */}
                <motion.div
                    className="hero3d-wolf-eye hero3d-wolf-eye--left"
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="hero3d-wolf-eye hero3d-wolf-eye--right"
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.15, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                />

                {/* Golden Glow */}
                <div className="hero3d-glow" />

                {/* Left side: Flaming Trishul */}
                <motion.div
                    className="hero3d-trishul hero3d-trishul--left"
                    animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <span className="trishul-symbol">🔱</span>
                    <div className="trishul-flame" />
                </motion.div>

                {/* Right side: Swinging Temple Bell */}
                <motion.div
                    className="hero3d-bell hero3d-bell--right"
                    animate={{ rotate: [-18, 18, -18] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ originX: 0.5, originY: 0 }}
                >
                    🔔
                </motion.div>

                {/* Left side: Second Bell */}
                <motion.div
                    className="hero3d-bell hero3d-bell--left"
                    animate={{ rotate: [18, -18, 18] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                    style={{ originX: 0.5, originY: 0 }}
                >
                    🔔
                </motion.div>

                {/* Floating skulls (subtle) */}
                {[
                    { left: '5%', top: '30%', delay: 0 },
                    { left: '92%', top: '45%', delay: 1.5 },
                    { left: '15%', top: '70%', delay: 2.5 },
                    { left: '85%', top: '20%', delay: 1 },
                ].map((s, i) => (
                    <motion.div
                        key={i}
                        className="hero3d-skull"
                        style={{ left: s.left, top: s.top }}
                        animate={{ y: [0, -20, 0], opacity: [0.12, 0.3, 0.12] }}
                        transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
                    >
                        💀
                    </motion.div>
                ))}

                {/* Main 3D Interactive Section */}
                <motion.div
                    className="hero3d-content"
                    style={{ rotateX, rotateY, y: idolY, scale: idolScale, perspective: 1200 }}
                    initial={{ opacity: 0, scale: 1.15, z: -200 }}
                    animate={{ opacity: 1, scale: 1, z: 0 }}
                    transition={{ duration: 1.8, ease: 'easeOut' }}
                >
                    {/* Idol with aura + moon ring */}
                    <div className="hero3d-idol-wrap">
                        {/* Deep shadow layer */}
                        <div className="hero3d-shadow-layer" />
                        {/* Outer glow ring */}
                        <div className="hero3d-outer-ring" />
                        <div className="hero3d-moon-ring" />
                        <div className="hero3d-aura" />
                        {/* Depth layer behind idol */}
                        <div className="hero3d-depth-layer" />
                        <motion.img
                            src={heroPhoto || bhairoHero}
                            alt="Lord Kaal Bhairava"
                            className="hero3d-idol-img"
                            style={{ transformStyle: 'preserve-3d' }}
                            animate={{
                                filter: [
                                    'drop-shadow(0 0 30px rgba(255,80,0,0.6)) drop-shadow(0 20px 60px rgba(0,0,0,0.9))',
                                    'drop-shadow(0 0 60px rgba(255,150,0,0.9)) drop-shadow(0 20px 80px rgba(0,0,0,0.95))',
                                    'drop-shadow(0 0 30px rgba(255,80,0,0.6)) drop-shadow(0 20px 60px rgba(0,0,0,0.9))'
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                            whileHover={{
                                scale: 1.06,
                                filter: 'drop-shadow(0 0 80px rgba(255,160,0,1)) drop-shadow(0 30px 100px rgba(0,0,0,1))'
                            }}
                        />
                        {/* Diya flames at base */}
                        <div className="hero3d-diyas">
                            {[0, 1, 2, 3].map(i => (
                                <motion.div
                                    key={i}
                                    className="hero3d-diya"
                                    animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.2, 1] }}
                                    transition={{ duration: 0.8 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                                >
                                    🪔
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Text Content */}
                    <motion.div
                        className="hero3d-text"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 1 }}
                    >
                        <p className="hero3d-mantra">ॐ कालभैरवाय नमः</p>
                        <h1 className="hero3d-title">
                            {language === 'en' ? 'Shree Bhairo Mandir' : 'श्री भैरो मंदिर'}
                        </h1>
                        <p className="hero3d-subtitle">
                            {language === 'en'
                                ? 'A Divine Place of Faith and Devotion'
                                : 'आस्था और भक्ति का एक दिव्य स्थान'}
                        </p>
                        <div className="hero3d-buttons">
                            <a href="#about" className="hero3d-btn-primary">
                                {language === 'en' ? 'Enter the Temple' : 'मंदिर में प्रवेश करें'}
                                <FaChevronRight size={14} />
                            </a>
                            <button className="hero3d-btn-audio" onClick={toggleAudio}>
                                {isPlaying ? <FaPause /> : <FaPlay />}
                                {isPlaying
                                    ? (language === 'en' ? 'Pause Bells' : 'घंटी रोकें')
                                    : (language === 'en' ? 'Play Temple Bells' : 'मंदिर की घंटी')}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Falling Flower Petals */}
                <div className="hero3d-petals">
                    {petals.map((p, i) => (
                        <motion.div
                            key={i}
                            className="hero3d-petal"
                            initial={{ x: p.startX + 'vw', y: -20, rotate: 0, opacity: 0 }}
                            animate={{ y: '110vh', x: (p.startX + p.dx / 10) + 'vw', rotate: 360, opacity: [0, 0.9, 0] }}
                            transition={{ duration: p.dur, repeat: Infinity, ease: 'linear', delay: p.delay }}
                        >
                            <span style={{ fontSize: p.size + 'px' }}>✿</span>
                        </motion.div>
                    ))}
                </div>

                {/* Fire embers rising from bottom */}
                <div className="hero3d-fire-row">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="hero3d-ember"
                            style={{ left: (10 + i * 12) + '%' }}
                            animate={{ y: [0, -200], opacity: [0.9, 0], scale: [1, 0.3] }}
                            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, ease: 'easeOut', delay: i * 0.3 }}
                        />
                    ))}
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="section-container">
                <h2 className="section-title">{about[language]?.title || about.en.title}</h2>
                <p className="section-subtitle">{about[language]?.subtitle || about.en.subtitle}</p>
                <div className="about-content">
                    <p>{about[language]?.description || about.en.description}</p>
                </div>
            </section>

            {/* Daily Aarti Schedule */}
            <section id="schedule" className="section-container" style={{ backgroundColor: 'var(--white)' }}>
                <h2 className="section-title">{t('sections.schedule')}</h2>
                <p className="section-subtitle">{language === 'en' ? 'Join us in our daily spiritual offerings.' : 'हमारे दैनिक आध्यात्मिक कार्यक्रमों में शामिल हों।'}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
                    {[
                        { key: 'mangala', en: 'Mangala Aarti', hi: 'मंगला आरती', time: schedule.mangala },
                        { key: 'rajbhog', en: 'Rajbhog Aarti', hi: 'राजभोग आरती', time: schedule.rajbhog },
                        { key: 'sandhya', en: 'Sandhya Aarti', hi: 'संध्या आरती', time: schedule.sandhya },
                        { key: 'shayan', en: 'Shayan Aarti', hi: 'शयन आरती', time: schedule.shayan },
                    ].map(item => (
                        <div key={item.key} style={{ padding: '2rem', background: 'var(--off-white)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid rgba(255,215,0,0.3)' }}>
                            <h3 style={{ color: 'var(--saffron-dark)', marginBottom: '0.5rem' }}>{language === 'en' ? item.en : item.hi}</h3>
                            <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>{item.time}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Gods & Prayers Section */}
            <section id="gods" className="section-container">
                <h2 className="section-title">{t('sections.gods')}</h2>
                <p className="section-subtitle">{language === 'en' ? 'Seek blessings from the divine deities.' : 'दिव्य देवी-देवताओं का आशीर्वाद लें।'}</p>
                <div className="grid-container">
                    {gods.map(god => (
                        <Link key={god.id} to={`/god/${god.id}`} className="card god-card">
                            {god.image ? (
                                <img src={god.image} alt={god.name?.en || god.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ width: '100%', height: '250px', background: 'linear-gradient(45deg,var(--maroon),var(--saffron-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}>
                                    <h2 style={{ fontSize: '3rem' }}>ॐ</h2>
                                </div>
                            )}
                            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ marginBottom: '0.5rem' }}>{god.name?.[language] || god.name?.en || god.name}</h3>
                                <p style={{ color: 'var(--text-light)', fontStyle: 'italic', marginBottom: '1rem' }}>"{god.mantra?.[language] || god.mantra?.en || god.mantra}"</p>
                                <span className="btn btn-audio" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>{t('common.view_details')}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Photo Gallery */}
            <section id="gallery" className="section-container" style={{ backgroundColor: 'var(--white)' }}>
                <h2 className="section-title">{t('sections.gallery')}</h2>
                <p className="section-subtitle">{language === 'en' ? 'Glimpses of divine moments, festivals, and architecture.' : 'दिव्य क्षणों और त्योहारों की झलकियाँ।'}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                    {gallery.length === 0 ? (
                        <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.7 }}>No photos available yet.</p>
                    ) : gallery.map(img => (
                        <div key={img.id} style={{ height: '250px', borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer' }}>
                            <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                        </div>
                    ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button className="btn btn-primary">{t('common.view_all_photos')}</button>
                </div>
            </section>

            {/* Festivals & Events */}
            <section id="events" className="section-container">
                <h2 className="section-title">{t('sections.events')}</h2>
                <p className="section-subtitle">{language === 'en' ? 'Celebrate the grand festivals with devotion and joy.' : 'भक्ति और खुशी के साथ भव्य त्योहार मनाएं।'}</p>
                <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {events.length === 0 ? (
                        <p style={{ textAlign: 'center', opacity: 0.7 }}>No upcoming events currently scheduled.</p>
                    ) : events.map(ev => (
                        <div key={ev.id} style={{ display: 'flex', background: 'var(--white)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)', alignItems: 'center' }}>
                            <div style={{ background: 'var(--saffron)', color: 'var(--white)', padding: '2rem', textAlign: 'center', minWidth: '150px' }}>
                                <h3 style={{ fontSize: '2rem', margin: 0 }}>{(ev.date?.[language] || ev.date?.en || '').split(' ')[0]}</h3>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '2px', margin: 0 }}>{(ev.date?.[language] || ev.date?.en || '').split(' ')[1] || ''}</p>
                            </div>
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{ color: 'var(--maroon)', marginBottom: '0.5rem' }}>{ev.title?.[language] || ev.title?.en}</h3>
                                <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>{ev.desc?.[language] || ev.desc?.en}</p>
                                <span style={{ color: 'var(--saffron-dark)', fontWeight: '600' }}>{language === 'en' ? 'Time' : 'समय'}: {ev.time?.[language] || ev.time?.en}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
