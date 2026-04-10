/**
 * Text-to-Speech (TTS) Utility Module
 * Wraps the native window.speechSynthesis API to provide robust voice loading,
 * high-quality language selection, and playback controls.
 */

let voices = [];

export const initVoices = () => {
    return new Promise((resolve) => {
        let availableVoices = window.speechSynthesis.getVoices();
        if (availableVoices.length > 0) {
            voices = availableVoices;
            resolve(voices);
        } else {
            window.speechSynthesis.onvoiceschanged = () => {
                voices = window.speechSynthesis.getVoices();
                resolve(voices);
            };
        }
    });
};

const getBestVoice = (langCode) => {
    const targetPrefix = langCode.split('-')[0].toLowerCase();
    // Be very forgiving: check both lang identifier and voice name for the prefix
    const langVoices = voices.filter(v => 
        v.lang.toLowerCase().includes(targetPrefix) || 
        v.name.toLowerCase().includes(targetPrefix) ||
        (targetPrefix === 'hi' && v.name.toLowerCase().includes('hindi'))
    );
    
    // If no matching voice is found, return null instead of forcing an English voice
    // This allows the browser to dynamically fetch a cloud voice using utterance.lang
    if (langVoices.length === 0) return null;
    
    const naturalVoice = langVoices.find(v => v.name.includes('Google') || v.name.includes('Premium') || v.name.includes('Natural'));
    return naturalVoice || langVoices[0];
};

export const playSpeech = async (text, lang = 'en', onEndCallback = () => {}) => {
    if (voices.length === 0) await initVoices();
    
    stopSpeech(); // Clear any existing speech queued
    
    const utterance = new SpeechSynthesisUtterance(text);
    const langCode = lang === 'hi' ? 'hi-IN' : 'en-US';
    
    const voice = getBestVoice(langCode);
    if (voice) {
        utterance.voice = voice;
    }
    
    utterance.lang = langCode;
    utterance.rate = 0.70; // Meditative, slow, and peaceful pacing
    utterance.pitch = 0.80; // Lower pitch creates a gentler, softer, more resonant tone
    utterance.volume = 0.90; // Slightly reduced volume so it isn't aggressive
    
    utterance.onend = onEndCallback;
    
    window.speechSynthesis.speak(utterance);
    return utterance;
};

export const pauseSpeech = () => {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
    }
};

export const resumeSpeech = () => {
    if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
    }
};

export const stopSpeech = () => {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending || window.speechSynthesis.paused) {
        window.speechSynthesis.cancel();
    }
};
