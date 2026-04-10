import React, { createContext, useState, useEffect } from 'react';
import DOMPurify from 'dompurify';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    // Check local storage for initial state, else use default demo data
    const loadInitialState = (key, defaultData) => {
        const saved = localStorage.getItem(key);
        if (!saved) return defaultData;
        try {
            const parsed = JSON.parse(saved);
            // Data Migration: Check if legacy flat data exists and reset to new bilingual structure
            if (key === 'temple_about' && !parsed.en) return defaultData;
            if (key === 'temple_gods' && Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0].name === 'string') return defaultData;
            if (key === 'temple_members' && Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0].name === 'string') return defaultData;
            if (key === 'temple_events' && Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0].title === 'string') return defaultData;
            if (key === 'temple_contact' && typeof parsed.address === 'string') return defaultData;
            
            return parsed;
        } catch (e) {
            return defaultData;
        }
    };

    const [language, setLanguage] = useState(() => localStorage.getItem('temple_lang') || 'en');

    useEffect(() => {
        localStorage.setItem('temple_lang', language);
        document.documentElement.setAttribute('lang', language);
    }, [language]);

    const translations = {
        en: {
            nav: {
                home: 'Home',
                about: 'About',
                gods: 'Gods & Prayers',
                gallery: 'Gallery',
                events: 'Events',
                members: 'Members',
                contact: 'Contact',
                admin: 'Admin'
            },
            home: {
                welcome: 'Welcome to',
                experience: 'Experience the divine peace and spiritual awakening in the heart of devotion.',
                discover: 'Discover More',
                play_bells: 'Play Temple Bells'
            },
            sections: {
                schedule: 'Daily Aarti & Schedule',
                gods: 'Gods & Prayers',
                gallery: 'Temple Gallery',
                events: 'Festivals & Events',
                members: 'Temple Committee Members',
                contact: 'Contact Us',
                follow: 'Follow Us'
            },
            footer: {
                rights: 'All Rights Reserved'
            },
            common: {
                view_details: 'View Details',
                view_all_photos: 'View All Photos'
            }
        },
        hi: {
            nav: {
                home: 'मुख्य पृष्ठ',
                about: 'हमारे बारे में',
                gods: 'देवी-देवता',
                gallery: 'गैलरी',
                events: 'कार्यक्रम',
                members: 'समिति सदस्य',
                contact: 'संपर्क',
                admin: 'एडमिन'
            },
            home: {
                welcome: 'आपका स्वागत है',
                experience: 'भक्ति के हृदय में दिव्य शांति और आध्यात्मिक जागृति का अनुभव करें।',
                discover: 'अधिक जानें',
                play_bells: 'मंदिर की घंटी'
            },
            sections: {
                schedule: 'दैनिक आरती एवं समय सारणी',
                gods: 'देवी-देवता एवं प्रार्थना',
                gallery: 'मंदिर गैलरी',
                events: 'त्योहार एवं कार्यक्रम',
                members: 'मंदिर समिति के सदस्य',
                contact: 'संपर्क करें',
                follow: 'हमसे जुड़ें'
            },
            footer: {
                rights: 'सर्वाधिकार सुरक्षित'
            },
            common: {
                view_details: 'विवरण देखें',
                view_all_photos: 'सभी फोटो देखें'
            }
        }
    };

    const t = (path) => {
        const keys = path.split('.');
        let result = translations[language];
        for (const key of keys) {
            if (result[key]) result = result[key];
            else return path;
        }
        return result;
    };

    const defaultSchedule = {
        mangala: '05:30',
        rajbhog: '12:00',
        sandhya: '19:00',
        shayan: '21:30'
    };

    const defaultEvents = [
        { 
            id: 1, 
            title: { en: 'Makar Sankranti Special Aarti', hi: 'मकर संक्रांति विशेष आरती' }, 
            date: { en: '14 Jan', hi: '14 जनवरी' }, 
            time: { en: '6:00 AM - 9:00 AM', hi: 'सुबह 6:00 - 9:00 बजे तक' }, 
            desc: { en: 'Join us for a special morning Aarti and Prasad distribution.', hi: 'विशेष सुबह की आरती और प्रसाद वितरण के लिए हमारे साथ जुड़ें।' } 
        },
        { 
            id: 2, 
            title: { en: 'Maha Shivaratri Celebrations', hi: 'महाशिवरात्रि महोत्सव' }, 
            date: { en: '08 Mar', hi: '8 मार्च' }, 
            time: { en: '7:00 PM onwards', hi: 'शाम 7:00 बजे से' }, 
            desc: { en: 'Experience the grand divine night with continuous Rudrabhishek, Bhajans, and Jagran.', hi: 'निरंतर रुद्राभिषेक, भजनों और जागरण के साथ भव्य दिव्य रात्रि का अनुभव करें।' } 
        }
    ];

    const defaultGods = [
        { 
            id: 'shiva', 
            name: { en: 'Lord Shiva', hi: 'भगवान शिव' }, 
            mantra: { en: 'Om Namah Shivaya', hi: 'ॐ नमः शिवाय' }, 
            image: '/src/assets/shiva_statue.png' 
        },
        { 
            id: 'ganesha', 
            name: { en: 'Lord Ganesha', hi: 'भगवान गणेश' }, 
            mantra: { en: 'Om Gam Ganapataye Namaha', hi: 'ॐ गम गणपतये नमः' }, 
            image: '/src/assets/ganesha_statue.png' 
        }
    ];

    const defaultGallery = [
        { id: 1, src: '/src/assets/temple_hero_bg.png', alt: 'Temple Background' },
        { id: 2, src: '/src/assets/shiva_statue.png', alt: 'Shiva Statue' },
        { id: 3, src: '/src/assets/ganesha_statue.png', alt: 'Ganesha Statue' }
    ];

    const defaultMembers = [
        { id: '1', name: { en: 'Shri Ram Kumar', hi: 'श्री राम कुमार' }, role: { en: 'Pradhan', hi: 'प्रधान' }, photo: '/src/assets/shiva_statue.png' },
        { id: '2', name: { en: 'Shri Shyam Singh', hi: 'श्री श्याम सिंह' }, role: { en: 'Mahanantri', hi: 'महानंत्री' }, photo: '/src/assets/ganesha_statue.png' }
    ];


    const defaultContactDetails = {
        address: { 
            en: '123 Spiritual Way, Devotion City, IN 400001', 
            hi: '123 स्पिरिचुअल वे, डिवोशन सिटी, भारत 400001' 
        },
        phone: '+91 98765 43210',
        email: 'info@bhairomandir.com'
    };

    const defaultSocialLinks = {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com'
    };

    const defaultAbout = {
        en: {
            title: 'About the Temple',
            subtitle: 'A sanctuary of faith, devotion, and timeless heritage.',
            description: 'Bhairo Mandir has stood as a beacon of hope and devotion for generations. Architecturally grand and spiritually profound, it offers a tranquil escape from the chaos of modern life. Join us in our daily prayers, experience the divine energy, and find inner peace.'
        },
        hi: {
            title: 'मंदिर के बारे में',
            subtitle: 'आस्था, भक्ति और कालातीत विरासत का एक अभयारण्य।',
            description: 'भैरो मंदिर पीढ़ियों से आशा और भक्ति का प्रतीक रहा है। स्थापत्य रूप से भव्य और आध्यात्मिक रूप से गहरा, यह आधुनिक जीवन की उथल-पुथल से एक शांत पलायन प्रदान करता है। हमारी दैनिक प्रार्थनाओं में हमसे जुड़ें, दिव्य ऊर्जा का अनुभव करें और आंतरिक शांति प्राप्त करें।'
        }
    };

    const defaultHomeContent = {
        en: {
            welcome: 'Welcome to',
            experience: 'Experience the divine peace and spiritual awakening in the heart of devotion.',
            discover: 'Discover More',
            play_bells: 'Play Temple Bells'
        },
        hi: {
            welcome: 'आपका स्वागत है',
            experience: 'भक्ति के हृदय में दिव्य शांति और आध्यात्मिक जागृति का अनुभव करें।',
            discover: 'अधिक जानें',
            play_bells: 'मंदिर की घंटी'
        }
    };

    const defaultAdmin = { 
        username: 'admin', 
        password: 'admin123',
        email: 'admin@bhairomandir.com' // Critical for Forgotten Password OTP mapping
    };

    const [schedule, setSchedule] = useState(() => loadInitialState('temple_schedule', defaultSchedule));
    const [events, setEvents] = useState(() => loadInitialState('temple_events', defaultEvents));
    const [gods, setGods] = useState(() => loadInitialState('temple_gods', defaultGods));
    const [gallery, setGallery] = useState(() => loadInitialState('temple_gallery', defaultGallery));
    const [contactDetails, setContactDetails] = useState(() => loadInitialState('temple_contact', defaultContactDetails));
    const [socialLinks, setSocialLinks] = useState(() => loadInitialState('temple_social', defaultSocialLinks));
    const [about, setAbout] = useState(() => loadInitialState('temple_about', defaultAbout));
    const [homeContent, setHomeContent] = useState(() => loadInitialState('temple_home', defaultHomeContent));
    
    // Obfuscated Admin Store Migrator
    const [adminCredentials, setAdminCredentials] = useState(() => {
        try {
            const saved = localStorage.getItem('_t_auth_cache');
            if (saved) return { ...defaultAdmin, ...JSON.parse(atob(saved)) };
            const legacy = localStorage.getItem('temple_admin');
            if (legacy) return { ...defaultAdmin, ...JSON.parse(legacy) };
        } catch(e) {}
        return defaultAdmin;
    });
    
    const [members, setMembers] = useState(() => loadInitialState('temple_members', defaultMembers));
    const [heroPhoto, setHeroPhoto] = useState(() => localStorage.getItem('temple_hero_photo') || null);

    // Persist changes to localStorage
    useEffect(() => { localStorage.setItem('temple_schedule', JSON.stringify(schedule)); }, [schedule]);
    useEffect(() => { localStorage.setItem('temple_events', JSON.stringify(events)); }, [events]);
    useEffect(() => { localStorage.setItem('temple_gods', JSON.stringify(gods)); }, [gods]);
    useEffect(() => { localStorage.setItem('temple_gallery', JSON.stringify(gallery)); }, [gallery]);
    useEffect(() => { localStorage.setItem('temple_contact', JSON.stringify(contactDetails)); }, [contactDetails]);
    useEffect(() => { localStorage.setItem('temple_social', JSON.stringify(socialLinks)); }, [socialLinks]);
    useEffect(() => { localStorage.setItem('temple_about', JSON.stringify(about)); }, [about]);
    useEffect(() => { localStorage.setItem('temple_home', JSON.stringify(homeContent)); }, [homeContent]);
    useEffect(() => { 
        localStorage.setItem('_t_auth_cache', btoa(JSON.stringify(adminCredentials))); 
        localStorage.removeItem('temple_admin'); // cleanup legacy 
    }, [adminCredentials]);
    useEffect(() => { localStorage.setItem('temple_members', JSON.stringify(members)); }, [members]);
    useEffect(() => {
        if (heroPhoto) {
            localStorage.setItem('temple_hero_photo', heroPhoto);
        } else {
            localStorage.removeItem('temple_hero_photo');
        }
    }, [heroPhoto]);

    // Zero-Trust Payload Purifier
    const purifyPayload = (obj) => {
        if (typeof obj === 'string') return DOMPurify.sanitize(obj);
        if (typeof obj !== 'object' || obj === null) return obj;
        const newObj = Array.isArray(obj) ? [] : {};
        for (const key in obj) {
            newObj[key] = purifyPayload(obj[key]);
        }
        return newObj;
    };

    // Actions (Protected by DOMPurify)
    const updateSchedule = (newSchedule) => setSchedule(purifyPayload(newSchedule));

    const addEvent = (event) => setEvents([...events, purifyPayload({ ...event, id: Date.now() })]);
    const deleteEvent = (id) => setEvents(events.filter(e => e.id !== id));

    const addGod = (god) => setGods([...gods, purifyPayload({ ...god, id: god.name.toLowerCase().replace(/\s+/g, '-') })]);
    const deleteGod = (id) => setGods(gods.filter(g => g.id !== id));

    const addGalleryImage = (imageSrc) => setGallery([...gallery, { id: Date.now(), src: imageSrc, alt: 'User Uploaded Image' }]);
    const deleteGalleryImage = (id) => setGallery(gallery.filter(g => g.id !== id));

    const addMember = (member) => setMembers([...members, purifyPayload({ ...member, id: Date.now().toString() })]);
    const deleteMember = (id) => setMembers(members.filter(m => m.id !== id));

    const updateContactDetails = (details) => setContactDetails(purifyPayload(details));
    const updateSocialLinks = (links) => setSocialLinks(purifyPayload(links));

    const updateAbout = (newAbout) => setAbout(purifyPayload(newAbout));

    const updateHomeContent = (newHome) => setHomeContent(purifyPayload(newHome));

    const updateAdminCredentials = (newAuth) => setAdminCredentials(purifyPayload(newAuth));

    const updateHeroPhoto = (dataUrl) => setHeroPhoto(dataUrl);

    return (
        <DataContext.Provider value={{
            schedule, updateSchedule,
            events, addEvent, deleteEvent,
            gods, addGod, deleteGod,
            gallery, addGalleryImage, deleteGalleryImage,
            members, addMember, deleteMember,
            contactDetails, updateContactDetails,
            socialLinks, updateSocialLinks,
            about, updateAbout,
            homeContent, updateHomeContent,
            heroPhoto, updateHeroPhoto,
            adminCredentials, updateAdminCredentials,
            language, setLanguage, t
        }}>
            {children}
        </DataContext.Provider>
    );
};
