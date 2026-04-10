/**
 * Advanced Frontend Security Utilities
 * Implements Zero-Trust client architecture principles including cryptographic hashing,
 * session timeouts, automated brute-force rate limit tracking, and canvas image stripping.
 */

// 1. Cryptographic Hashing
export const hashPassword = async (password) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

// 2. Advanced Session Handling (Mock JWT)
const SESSION_KEY = '_secure_jwt_session';
const SESSION_DURATION_MS = 60 * 60 * 1000; // 1 hour

export const setSecureSession = () => {
    const token = { timestamp: Date.now(), exp: Date.now() + SESSION_DURATION_MS };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(token));
};

export const clearSecureSession = () => {
    sessionStorage.removeItem(SESSION_KEY);
};

export const isValidSession = () => {
    try {
        const tokenString = sessionStorage.getItem(SESSION_KEY);
        if (!tokenString) return false;
        const token = JSON.parse(tokenString);
        if (Date.now() > token.exp) {
            clearSecureSession(); // Auto-expire
            return false;
        }
        // Rotate token to extend session if still active
        setSecureSession();
        return true;
    } catch {
        return false;
    }
};

// 3. Brute-Force Rate Limiting
const LOCKOUT_KEY = '_auth_lockout';
const ATTEMPTS_KEY = '_auth_attempts';
export const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 mins

export const checkLockoutStatus = () => {
    const lockoutUntil = localStorage.getItem(LOCKOUT_KEY);
    if (lockoutUntil && Date.now() < parseInt(lockoutUntil)) {
        return Math.ceil((parseInt(lockoutUntil) - Date.now()) / 1000 / 60); // Return minutes left
    }
    if (lockoutUntil && Date.now() >= parseInt(lockoutUntil)) {
        localStorage.removeItem(LOCKOUT_KEY);
        localStorage.removeItem(ATTEMPTS_KEY);
    }
    return 0; // Not locked out
};

export const registerFailedAttempt = () => {
    let attempts = parseInt(localStorage.getItem(ATTEMPTS_KEY) || '0');
    attempts += 1;
    localStorage.setItem(ATTEMPTS_KEY, attempts.toString());

    if (attempts >= MAX_ATTEMPTS) {
        localStorage.setItem(LOCKOUT_KEY, (Date.now() + LOCKOUT_DURATION_MS).toString());
    }
    return MAX_ATTEMPTS - attempts; // return remaining attempts
};

export const resetAttempts = () => {
    localStorage.removeItem(ATTEMPTS_KEY);
    localStorage.removeItem(LOCKOUT_KEY);
};

// 4. Image Sanitization and Compression (Canvas Execution)
export const sanitizeImage = (file, maxWidth = 1920, maxHeight = 1080) => {
    return new Promise((resolve, reject) => {
        if (!file.type.match(/image.*/)) {
            return reject(new Error("File is not an image"));
        }

        const reader = new FileReader();
        reader.onload = (readerEvent) => {
            const image = new Image();
            image.onload = () => {
                const canvas = document.createElement('canvas');
                let width = image.width;
                let height = image.height;

                // Enforce max bounds and aspect ratio
                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(image, 0, 0, width, height);
                // Extract clean Base64 with 85% webp compression and zero EXIF
                const dataUrl = canvas.toDataURL('image/webp', 0.85); 
                resolve(dataUrl);
            };
            image.onerror = () => reject(new Error("Invalid image structure"));
            image.src = readerEvent.target.result;
        };
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(file);
    });
};
