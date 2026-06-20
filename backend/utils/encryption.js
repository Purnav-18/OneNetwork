const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';
// Ensure key is 32 bytes. If JWT_SECRET is shorter/longer, hash it to get exactly 32 bytes.
const getSecretKey = () => {
  const secret = process.env.JWT_SECRET || 'defaultsupersecretkeyforonenetworkencrypt';
  return crypto.createHash('sha256').update(secret).digest();
};

const IV_LENGTH = 16;

const encrypt = (text) => {
  if (!text) return null;
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, getSecretKey(), iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  // Combine IV and encrypted string
  return `${iv.toString('hex')}:${encrypted}`;
};

const decrypt = (encryptedText) => {
  if (!encryptedText) return null;
  try {
    const parts = encryptedText.split(':');
    if (parts.length !== 2) return null;
    const iv = Buffer.from(parts[0], 'hex');
    const encrypted = parts[1];
    const decipher = crypto.createDecipheriv(ALGORITHM, getSecretKey(), iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    console.error('Decryption failed:', error.message);
    return null;
  }
};

module.exports = { encrypt, decrypt };
