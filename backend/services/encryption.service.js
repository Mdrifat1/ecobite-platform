const crypto = require('crypto');

const ALGORITHM = 'aes-256-gcm';
// Generate a 32-byte key. In production, securely store this in .env (e.g., process.env.ENCRYPTION_KEY)
// For this example, we generate a random key if one isn't provided.
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY 
    ? Buffer.from(process.env.ENCRYPTION_KEY, 'hex') 
    : crypto.randomBytes(32); 

/**
 * Encrypts a buffer and bundles the IV and Auth Tag with the ciphertext.
 */
function encryptBuffer(buffer) {
    // GCM standard requires a 12-byte (96-bit) Initialization Vector
    const iv = crypto.randomBytes(12); 
    const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
    
    const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
    const authTag = cipher.getAuthTag(); // 16 bytes for GCM
    
    // Store as a single buffer: [IV (12 bytes)] + [AuthTag (16 bytes)] + [Encrypted File Data]
    return Buffer.concat([iv, authTag, encrypted]);
}

/**
 * Extracts the IV and Auth Tag, then decrypts the buffer.
 */
function decryptBuffer(encryptedBuffer) {
    const iv = encryptedBuffer.subarray(0, 12);
    const authTag = encryptedBuffer.subarray(12, 28);
    const encryptedData = encryptedBuffer.subarray(28);
    
    const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
    decipher.setAuthTag(authTag);
    
    // Decrypt and verify integrity
    return Buffer.concat([decipher.update(encryptedData), decipher.final()]);
}

module.exports = { encryptBuffer, decryptBuffer };