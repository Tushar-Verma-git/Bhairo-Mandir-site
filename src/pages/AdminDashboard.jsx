import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaCalendarAlt, FaCamera, FaClock, FaSignOutAlt, FaTrash, FaCog, FaUsers, FaInfoCircle, FaBars, FaTimes } from 'react-icons/fa';
import { DataContext } from '../context/DataContext';
import { isValidSession, clearSecureSession, sanitizeImage, hashPassword } from '../utils/security';
import DOMPurify from 'dompurify';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const { schedule, updateSchedule, gods, deleteGod, addGod, events, deleteEvent, addEvent, adminCredentials, updateAdminCredentials, contactDetails, updateContactDetails, socialLinks, updateSocialLinks, about, updateAbout, homeContent, updateHomeContent, heroPhoto, updateHeroPhoto } = useContext(DataContext);

    // Local state for forms
    const [newGodNameEn, setNewGodNameEn] = useState('');
    const [newGodNameHi, setNewGodNameHi] = useState('');
    const [newGodMantraEn, setNewGodMantraEn] = useState('');
    const [newGodMantraHi, setNewGodMantraHi] = useState('');
    
    const [scheduleState, setScheduleState] = useState(schedule);
    const [newUsername, setNewUsername] = useState(adminCredentials?.username || '');
    const [newPassword, setNewPassword] = useState(''); // Don't prefill the hash
    const [newEmail, setNewEmail] = useState(adminCredentials?.email || 'admin@bhairomandir.com');
    const [contactState, setContactState] = useState(contactDetails);
    const [socialState, setSocialState] = useState(socialLinks);
    const [aboutState, setAboutState] = useState(about);
    const [homeState, setHomeState] = useState(homeContent);
    const { gallery, addGalleryImage, deleteGalleryImage } = useContext(DataContext);
    const { members, addMember, deleteMember } = useContext(DataContext);
    const fileInputRef = React.useRef(null);
    const memberFileInputRef = React.useRef(null);
    const heroPhotoInputRef = React.useRef(null);
    const [newMemberNameEn, setNewMemberNameEn] = useState('');
    const [newMemberNameHi, setNewMemberNameHi] = useState('');
    const [newMemberRoleEn, setNewMemberRoleEn] = useState('Members');
    const [newMemberRoleHi, setNewMemberRoleHi] = useState('सदस्य');
    const [newMemberPhoto, setNewMemberPhoto] = useState(null);

    const [newEventTitleEn, setNewEventTitleEn] = useState('');
    const [newEventTitleHi, setNewEventTitleHi] = useState('');
    const [newEventDateEn, setNewEventDateEn] = useState('');
    const [newEventDateHi, setNewEventDateHi] = useState('');
    const [newEventTimeEn, setNewEventTimeEn] = useState('');
    const [newEventTimeHi, setNewEventTimeHi] = useState('');
    const [newEventDescEn, setNewEventDescEn] = useState('');
    const [newEventDescHi, setNewEventDescHi] = useState('');

    // Sync local forms if context changes
    useEffect(() => { setScheduleState(schedule); }, [schedule]);
    useEffect(() => { setAboutState(about); }, [about]);
    useEffect(() => { setHomeState(homeContent); }, [homeContent]);

    useEffect(() => {
        // Secure JWT-like auth check
        if (!isValidSession()) {
            navigate('/admin');
        }
    }, [navigate]);

    const handleLogout = () => {
        clearSecureSession();
        navigate('/admin');
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const cleanImage = await sanitizeImage(file);
                addGalleryImage(cleanImage);
            } catch (err) {
                alert("Image upload failed: " + err.message);
            }
        }
    };

    const handleMemberPhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const cleanImage = await sanitizeImage(file, 800, 800); // 800x800 for members
                setNewMemberPhoto(cleanImage);
            } catch (err) {
                alert("Photo upload failed: " + err.message);
            }
        }
    };

    const handleHeroPhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const cleanImage = await sanitizeImage(file);
                updateHeroPhoto(cleanImage);
            } catch (err) {
                alert("Photo upload failed: " + err.message);
            }
        }
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <>
                        <div className="stats-grid fade-in">
                            <div className="stat-card">
                                <h4>Total Gods</h4>
                                <div className="value">3</div>
                            </div>
                            <div className="stat-card">
                                <h4>Upcoming Events</h4>
                                <div className="value">2</div>
                            </div>
                            <div className="stat-card">
                                <h4>Gallery Photos</h4>
                                <div className="value">{gallery?.length || 0}</div>
                            </div>
                            <div className="stat-card">
                                <h4>Total Members</h4>
                                <div className="value">{members?.length || 0}</div>
                            </div>
                        </div>
                        <div className="admin-card fade-in">
                            <h3>Recent Activity</h3>
                            <p style={{ color: 'var(--text-light)' }}>- Updated Sandhya Aarti Time</p>
                            <p style={{ color: 'var(--text-light)' }}>- Added new photos to Gallery</p>
                        </div>
                    </>
                );
            case 'gods':
                return (
                    <div className="admin-card fade-in">
                        <h3>Manage Gods & Prayers</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Add or delete deities present in the temple.</p>

                        <div style={{ background: 'var(--off-white)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
                            <h4>Add New God</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                <input type="text" placeholder="God Name (English)" className="form-control" value={newGodNameEn} onChange={e => setNewGodNameEn(e.target.value)} />
                                <input type="text" placeholder="देवानगरी नाम (Hindi)" className="form-control" value={newGodNameHi} onChange={e => setNewGodNameHi(e.target.value)} />
                                <input type="text" placeholder="Mantra (English)" className="form-control" value={newGodMantraEn} onChange={e => setNewGodMantraEn(e.target.value)} />
                                <input type="text" placeholder="मंत्र (Hindi)" className="form-control" value={newGodMantraHi} onChange={e => setNewGodMantraHi(e.target.value)} />
                            </div>
                            <button 
                                className="btn btn-primary" 
                                style={{ marginTop: '1rem' }} 
                                onClick={() => { 
                                    if (newGodNameEn && newGodNameHi) { 
                                        addGod({ 
                                            name: { en: newGodNameEn, hi: newGodNameHi }, 
                                            mantra: { en: newGodMantraEn || 'Om...', hi: newGodMantraHi || 'ॐ...' }, 
                                            image: '/src/assets/ganesha_statue.png' 
                                        }); 
                                        setNewGodNameEn(''); setNewGodNameHi(''); 
                                        setNewGodMantraEn(''); setNewGodMantraHi(''); 
                                    } 
                                }}
                            >
                                Add God
                            </button>
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {gods.map(god => (
                                <div key={god.id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <strong>{god.name.en} | {god.name.hi}</strong>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', margin: 0 }}>Mantra (EN): {god.mantra.en}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', margin: 0 }}>मंत्र (HI): {god.mantra.hi}</p>
                                    </div>
                                    <button className="btn" style={{ background: '#ffebee', color: 'var(--maroon)' }} onClick={() => deleteGod(god.id)}>Delete</button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'schedule':
                return (
                    <div className="admin-card fade-in">
                        <h3>Update Prayer Schedule</h3>
                        <form style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }} onSubmit={e => { e.preventDefault(); updateSchedule(scheduleState); alert("Schedule Updated!"); }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Mangala Aarti</label>
                                <input type="time" className="form-control" value={scheduleState.mangala} onChange={e => setScheduleState({ ...scheduleState, mangala: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Rajbhog Aarti</label>
                                <input type="time" className="form-control" value={scheduleState.rajbhog} onChange={e => setScheduleState({ ...scheduleState, rajbhog: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Sandhya Aarti</label>
                                <input type="time" className="form-control" value={scheduleState.sandhya} onChange={e => setScheduleState({ ...scheduleState, sandhya: e.target.value })} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Shayan Aarti</label>
                                <input type="time" className="form-control" value={scheduleState.shayan || '21:30'} onChange={e => setScheduleState({ ...scheduleState, shayan: e.target.value })} />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Schedule</button>
                        </form>
                    </div>
                );
            case 'gallery':
                return (
                    <div className="admin-card fade-in">
                        <h3>Manage Gallery</h3>
                        <div
                            style={{ border: '2px dashed #ccc', padding: '2rem', textAlign: 'center', borderRadius: '8px', marginBottom: '2rem', cursor: 'pointer' }}
                            onClick={() => fileInputRef.current.click()}
                        >
                            <FaCamera size={30} color="#ccc" style={{ marginBottom: '1rem' }} />
                            <p>Click here to upload photos</p>
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                onChange={handleImageUpload}
                            />
                        </div>
                        <h4>Uploaded Media</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            {gallery.map(img => (
                                <div key={img.id} style={{ height: '150px', background: 'var(--off-white)', borderRadius: '8px', border: '1px solid #ddd', overflow: 'hidden', position: 'relative' }}>
                                    <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <button
                                        onClick={() => deleteGalleryImage(img.id)}
                                        style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(255,0,0,0.8)', color: 'white', border: 'none', borderRadius: '50%', width: '25px', height: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                    >
                                        <FaTrash size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'members':
                return (
                    <div className="admin-card fade-in">
                        <h3>Manage Temple Members</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Add or delete committee members.</p>

                        <div style={{ background: 'var(--off-white)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                            <h4>Add New Member</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name (English)</label>
                                    <input type="text" placeholder="Member Name" className="form-control" value={newMemberNameEn} onChange={e => setNewMemberNameEn(e.target.value)} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>नाम (Hindi)</label>
                                    <input type="text" placeholder="नाम" className="form-control" value={newMemberNameHi} onChange={e => setNewMemberNameHi(e.target.value)} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Role (English)</label>
                                    <select className="form-control" value={newMemberRoleEn} onChange={e => setNewMemberRoleEn(e.target.value)}>
                                        <option value="Pradhan">Pradhan</option>
                                        <option value="vice Pradhan">Vice Pradhan</option>
                                        <option value="Mahanantri">Mahanantri</option>
                                        <option value="mantri">Mantri</option>
                                        <option value="Treasurer">Treasurer</option>
                                        <option value="Assistent Treasurer">Assistant Treasurer</option>
                                        <option value="Prachar Mantri">Prachar Mantri</option>
                                        <option value="Legal Advisor">Legal Advisor</option>
                                        <option value="Media Prabhari">Media Prabhari</option>
                                        <option value="Members">Member</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>पद (Hindi)</label>
                                    <input type="text" placeholder="पद (e.g. प्रधान)" className="form-control" value={newMemberRoleHi} onChange={e => setNewMemberRoleHi(e.target.value)} />
                                </div>
                            </div>
                            
                            <div style={{ marginTop: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Photo</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <button 
                                        className="btn" 
                                        style={{ background: '#e0e0e0', color: '#333' }}
                                        onClick={() => memberFileInputRef.current.click()}
                                    >
                                        <FaCamera style={{ marginRight: '5px' }}/> Choose Photo
                                    </button>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        ref={memberFileInputRef}
                                        style={{ display: 'none' }}
                                        onChange={handleMemberPhotoUpload}
                                    />
                                    {newMemberPhoto && <span style={{ color: 'green', fontSize: '0.9rem' }}>✓ Photo selected</span>}
                                </div>
                            </div>

                            <button 
                                className="btn btn-primary" 
                                style={{ marginTop: '1.5rem' }}
                                onClick={() => { 
                                    if (newMemberNameEn && newMemberNameHi) { 
                                        addMember({ 
                                            name: { en: newMemberNameEn, hi: newMemberNameHi }, 
                                            role: { en: newMemberRoleEn, hi: newMemberRoleHi }, 
                                            photo: newMemberPhoto || '' 
                                        }); 
                                        setNewMemberNameEn(''); 
                                        setNewMemberNameHi('');
                                        setNewMemberRoleEn('Members'); 
                                        setNewMemberRoleHi('सदस्य');
                                        setNewMemberPhoto(null); 
                                    } 
                                }}
                            >
                                Add Member
                            </button>
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {members?.map(member => (
                                <div key={member.id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', background: '#ccc' }}>
                                            <img src={member.photo || '/src/assets/shiva_statue.png'} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                        <div>
                                            <strong>{member.name.en} | {member.name.hi}</strong>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--maroon)', margin: 0, fontWeight: '500' }}>{member.role.en} | {member.role.hi}</p>
                                        </div>
                                    </div>
                                    <button className="btn" style={{ background: '#ffebee', color: 'var(--maroon)', padding: '0.5rem' }} onClick={() => deleteMember(member.id)}>
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'events':
                return (
                    <div className="admin-card fade-in">
                        <h3>Manage Events & News</h3>
                        <div style={{ background: 'var(--off-white)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                            <h4>Add New Event</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                <input type="text" placeholder="Event Title (English)" className="form-control" value={newEventTitleEn} onChange={e => setNewEventTitleEn(e.target.value)} />
                                <input type="text" placeholder="शीर्षक (Hindi)" className="form-control" value={newEventTitleHi} onChange={e => setNewEventTitleHi(e.target.value)} />
                                <input type="text" placeholder="Date (e.g. 15 Aug)" className="form-control" value={newEventDateEn} onChange={e => setNewEventDateEn(e.target.value)} />
                                <input type="text" placeholder="तारीख (e.g. 15 अगस्त)" className="form-control" value={newEventDateHi} onChange={e => setNewEventDateHi(e.target.value)} />
                                <input type="text" placeholder="Time (e.g. 6 PM)" className="form-control" value={newEventTimeEn} onChange={e => setNewEventTimeEn(e.target.value)} />
                                <input type="text" placeholder="समय" className="form-control" value={newEventTimeHi} onChange={e => setNewEventTimeHi(e.target.value)} />
                                <textarea placeholder="Description (English)" className="form-control" style={{ gridColumn: 'span 2' }} value={newEventDescEn} onChange={e => setNewEventDescEn(e.target.value)} />
                                <textarea placeholder="विवरण (Hindi)" className="form-control" style={{ gridColumn: 'span 2' }} value={newEventDescHi} onChange={e => setNewEventDescHi(e.target.value)} />
                            </div>
                            <button 
                                className="btn btn-primary" 
                                style={{ marginTop: '1rem' }}
                                onClick={() => {
                                    if (newEventTitleEn && newEventTitleHi) {
                                        addEvent({
                                            title: { en: newEventTitleEn, hi: newEventTitleHi },
                                            date: { en: newEventDateEn, hi: newEventDateHi },
                                            time: { en: newEventTimeEn, hi: newEventTimeHi },
                                            desc: { en: newEventDescEn, hi: newEventDescHi }
                                        });
                                        setNewEventTitleEn(''); setNewEventTitleHi('');
                                        setNewEventDateEn(''); setNewEventDateHi('');
                                        setNewEventTimeEn(''); setNewEventTimeHi('');
                                        setNewEventDescEn(''); setNewEventDescHi('');
                                    }
                                }}
                            >
                                Add Event
                            </button>
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {events.map(ev => (
                                <div key={ev.id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem' }}>
                                    <strong>{ev.title.en} | {ev.title.hi}</strong>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', margin: '0.5rem 0' }}>
                                        Date: {ev.date.en} | {ev.date.hi} <br/>
                                        Time: {ev.time.en} | {ev.time.hi}
                                    </p>
                                    <button className="btn" style={{ background: '#ffebee', color: 'var(--maroon)', padding: '0.3rem 0.8rem', fontSize: '0.8rem' }} onClick={() => deleteEvent(ev.id)}>Delete</button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'contact':
                return (
                    <div className="admin-card fade-in">
                        <h3>Contact & Social Links</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Update address, phone, email, and social media handles.</p>

                        <form style={{ display: 'grid', gap: '1rem', maxWidth: '600px' }} onSubmit={e => {
                            e.preventDefault();
                            updateContactDetails(contactState);
                            updateSocialLinks(socialState);
                            alert("Contact and Social Links Updated!");
                        }}>
                            <h4 style={{ marginTop: '1rem' }}>Contact Details</h4>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Address (English)</label>
                                <textarea className="form-control" rows="2" value={contactState.address.en} onChange={e => setContactState({ ...contactState, address: { ...contactState.address, en: e.target.value } })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>पता (Hindi)</label>
                                <textarea className="form-control" rows="2" value={contactState.address.hi} onChange={e => setContactState({ ...contactState, address: { ...contactState.address, hi: e.target.value } })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone</label>
                                    <input type="text" className="form-control" value={contactState.phone} onChange={e => setContactState({ ...contactState, phone: e.target.value })} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                                    <input type="email" className="form-control" value={contactState.email} onChange={e => setContactState({ ...contactState, email: e.target.value })} required />
                                </div>
                            </div>

                            <h4 style={{ marginTop: '1.5rem' }}>Social Media Links</h4>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Facebook URL</label>
                                <input type="url" className="form-control" value={socialState.facebook} onChange={e => setSocialState({ ...socialState, facebook: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Instagram URL</label>
                                <input type="url" className="form-control" value={socialState.instagram} onChange={e => setSocialState({ ...socialState, instagram: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Twitter URL</label>
                                <input type="url" className="form-control" value={socialState.twitter} onChange={e => setSocialState({ ...socialState, twitter: e.target.value })} required />
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Information</button>
                        </form>
                    </div>
                );
            case 'about':
                return (
                    <div className="admin-card fade-in">
                        <h3>Edit About Part</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Update the temple's story and introduction.</p>
                        
                        <form style={{ display: 'grid', gap: '1rem', maxWidth: '800px' }} onSubmit={e => {
                            e.preventDefault();
                            updateAbout(aboutState);
                            alert("About Section Updated!");
                        }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Main Title (English)</label>
                                    <input type="text" className="form-control" value={aboutState.en.title} onChange={e => setAboutState({...aboutState, en: {...aboutState.en, title: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>मुख्य शीर्षक (Hindi)</label>
                                    <input type="text" className="form-control" value={aboutState.hi.title} onChange={e => setAboutState({...aboutState, hi: {...aboutState.hi, title: e.target.value}})} required />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Subtitle (English)</label>
                                    <input type="text" className="form-control" value={aboutState.en.subtitle} onChange={e => setAboutState({...aboutState, en: {...aboutState.en, subtitle: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>उपशीर्षक (Hindi)</label>
                                    <input type="text" className="form-control" value={aboutState.hi.subtitle} onChange={e => setAboutState({...aboutState, hi: {...aboutState.hi, subtitle: e.target.value}})} required />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Description Paragraph (English)</label>
                                <textarea className="form-control" rows="6" value={aboutState.en.description} onChange={e => setAboutState({...aboutState, en: {...aboutState.en, description: e.target.value}})} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>विवरण (Hindi)</label>
                                <textarea className="form-control" rows="6" value={aboutState.hi.description} onChange={e => setAboutState({...aboutState, hi: {...aboutState.hi, description: e.target.value}})} required />
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Changes</button>
                        </form>
                    </div>
                );
            case 'home':
                return (
                    <div className="admin-card fade-in">
                        <h3>Edit Home Part (Hero)</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Update the welcome text and hero button labels.</p>
                        
                        <form style={{ display: 'grid', gap: '1rem', maxWidth: '800px' }} onSubmit={e => {
                            e.preventDefault();
                            updateHomeContent(homeState);
                            alert("Home Content Updated!");
                        }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Welcome Text (English)</label>
                                    <input type="text" className="form-control" value={homeState.en.welcome} onChange={e => setHomeState({...homeState, en: {...homeState.en, welcome: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>स्वागत पाठ (Hindi)</label>
                                    <input type="text" className="form-control" value={homeState.hi.welcome} onChange={e => setHomeState({...homeState, hi: {...homeState.hi, welcome: e.target.value}})} required />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Experience Subtitle (English)</label>
                                    <textarea className="form-control" rows="3" value={homeState.en.experience} onChange={e => setHomeState({...homeState, en: {...homeState.en, experience: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>अनुभव उपशीर्षक (Hindi)</label>
                                    <textarea className="form-control" rows="3" value={homeState.hi.experience} onChange={e => setHomeState({...homeState, hi: {...homeState.hi, experience: e.target.value}})} required />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Discover Button (English)</label>
                                    <input type="text" className="form-control" value={homeState.en.discover} onChange={e => setHomeState({...homeState, en: {...homeState.en, discover: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>बटन (अधिक जानें) (Hindi)</label>
                                    <input type="text" className="form-control" value={homeState.hi.discover} onChange={e => setHomeState({...homeState, hi: {...homeState.hi, discover: e.target.value}})} required />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Play Bells Text (English)</label>
                                    <input type="text" className="form-control" value={homeState.en.play_bells} onChange={e => setHomeState({...homeState, en: {...homeState.en, play_bells: e.target.value}})} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>घंटी बजाएं पाठ (Hindi)</label>
                                    <input type="text" className="form-control" value={homeState.hi.play_bells} onChange={e => setHomeState({...homeState, hi: {...homeState.hi, play_bells: e.target.value}})} required />
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Save Changes</button>
                        </form>

                        {/* ===== Hero Photo Section ===== */}
                        <div style={{ marginTop: '2.5rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
                            <h4 style={{ marginBottom: '0.5rem' }}>🖼️ Hero Photo</h4>
                            <p style={{ color: 'var(--text-light)', marginBottom: '1.2rem', fontSize: '0.9rem' }}>
                                Upload a new photo to replace the home page hero image.
                            </p>
                            <div style={{
                                width: '100%', maxWidth: '480px', height: '220px',
                                borderRadius: '10px', overflow: 'hidden',
                                border: '2px solid #ddd', marginBottom: '1.2rem',
                                background: '#111'
                            }}>
                                <img
                                    src={heroPhoto || '/src/assets/bhairav_home.jpg'}
                                    alt="Hero Preview"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => heroPhotoInputRef.current.click()}
                                >
                                    <FaCamera style={{ marginRight: '6px' }} /> Choose New Photo
                                </button>
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={heroPhotoInputRef}
                                    style={{ display: 'none' }}
                                    onChange={handleHeroPhotoUpload}
                                />
                                {heroPhoto && (
                                    <button
                                        className="btn"
                                        style={{ background: '#ffebee', color: 'var(--maroon)' }}
                                        onClick={() => updateHeroPhoto(null)}
                                    >
                                        Reset to Default
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                );
            case 'settings':
                return (
                    <div className="admin-card fade-in">
                        <h3>Admin Settings</h3>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Update your admin portal credentials.</p>

                        <form style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }} onSubmit={async e => {
                            e.preventDefault();
                            let finalPasswordHash = adminCredentials.password;
                            if (newPassword && newPassword.trim() !== '') {
                                finalPasswordHash = await hashPassword(newPassword);
                            }
                            updateAdminCredentials({ username: newUsername, password: finalPasswordHash, email: newEmail });
                            alert("Admin Credentials Updated Successfully!");
                            setNewPassword(''); // Clear the password field
                        }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>New Username</label>
                                <input type="text" className="form-control" value={newUsername} onChange={e => setNewUsername(e.target.value)} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Recovery Email (For Forgot Password)</label>
                                <input type="email" className="form-control" value={newEmail} onChange={e => setNewEmail(e.target.value)} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>New Password <span style={{fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 'normal'}}>(Leave blank to keep current)</span></label>
                                <input type="text" className="form-control" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Update Credentials</button>
                        </form>
                    </div>
                );
            default:
                return <div>Select an option</div>;
        }
    };

    return (
        <div className="admin-dashboard-container">
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-brand">
                    Bhairo Mandir Control
                    <button className="mobile-close-btn" onClick={() => setIsSidebarOpen(false)}>
                        <FaTimes />
                    </button>
                </div>
                <nav className="sidebar-nav">
                    <div className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setIsSidebarOpen(false); }}>
                        Overview
                    </div>
                    <div className={`sidebar-link ${activeTab === 'home' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); setIsSidebarOpen(false); }}>
                        <FaHeart /> Home Part
                    </div>
                    <div className={`sidebar-link ${activeTab === 'gods' ? 'active' : ''}`} onClick={() => { setActiveTab('gods'); setIsSidebarOpen(false); }}>
                        <FaHeart /> Gods & Prayers
                    </div>
                    <div className={`sidebar-link ${activeTab === 'schedule' ? 'active' : ''}`} onClick={() => { setActiveTab('schedule'); setIsSidebarOpen(false); }}>
                        <FaClock /> Schedule
                    </div>
                    <div className={`sidebar-link ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => { setActiveTab('gallery'); setIsSidebarOpen(false); }}>
                        <FaCamera /> Gallery
                    </div>
                    <div className={`sidebar-link ${activeTab === 'members' ? 'active' : ''}`} onClick={() => { setActiveTab('members'); setIsSidebarOpen(false); }}>
                        <FaUsers /> Members
                    </div>
                    <div className={`sidebar-link ${activeTab === 'events' ? 'active' : ''}`} onClick={() => { setActiveTab('events'); setIsSidebarOpen(false); }}>
                        <FaCalendarAlt /> Events
                    </div>
                    <div className={`sidebar-link ${activeTab === 'about' ? 'active' : ''}`} onClick={() => { setActiveTab('about'); setIsSidebarOpen(false); }}>
                        <FaInfoCircle /> About Part
                    </div>
                    <div className={`sidebar-link ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => { setActiveTab('contact'); setIsSidebarOpen(false); }}>
                        <FaCog /> Contact Info
                    </div>
                    <div className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }}>
                        <FaCog /> Settings
                    </div>
                </nav>

                <button className="btn logout-btn sidebar-link" onClick={handleLogout} style={{ marginTop: 'auto' }}>
                    <FaSignOutAlt /> Logout
                </button>
            </aside>

            <main className="dashboard-content">
                <header className="dashboard-header">
                    <div className="dashboard-header-left">
                        <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(true)}>
                            <FaBars />
                        </button>
                        <h2>Admin Dashboard</h2>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontWeight: '500' }}>Welcome, Admin</span>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--saffron)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>A</div>
                    </div>
                </header>

                {renderContent()}
            </main>
        </div>
    );
};

export default AdminDashboard;
