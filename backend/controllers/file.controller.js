const multer = require('multer');
const fs = require('fs').promises;
const path = require('path');
const { encryptBuffer, decryptBuffer } = require('../services/encryption.service');

// Store file in memory to encrypt before writing to disk
const storage = multer.memoryStorage();
const upload = multer({ 
    storage,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit (ideal for text/excel/PDF)
});

// Upload and Encrypt Handler
const uploadEncryptedFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const encryptedData = encryptBuffer(req.file.buffer);
        const fileName = `${Date.now()}-${req.file.originalname}.enc`;
        const uploadsDir = path.join(__dirname, '../uploads');
        
        // Ensure uploads directory exists
        await fs.mkdir(uploadsDir, { recursive: true });
        
        const filePath = path.join(uploadsDir, fileName);
        await fs.writeFile(filePath, encryptedData);

        res.status(200).json({
            message: 'File successfully encrypted and saved',
            fileName: fileName,
            originalName: req.file.originalname
        });
    } catch (error) {
        console.error('Encryption Error:', error);
        res.status(500).json({ error: 'File upload or encryption failed' });
    }
};

// Download and Decrypt Handler
const downloadDecryptedFile = async (req, res) => {
    try {
        const { fileName } = req.params;
        const filePath = path.join(__dirname, '../uploads', fileName);

        const encryptedData = await fs.readFile(filePath);
        const decryptedData = decryptBuffer(encryptedData);

        // Strip the ".enc" and timestamp to restore the original filename
        const originalName = fileName.replace('.enc', '').replace(/^\d+-/, '');

        res.setHeader('Content-Disposition', `attachment; filename="${originalName}"`);
        res.setHeader('Content-Type', 'application/octet-stream');
        res.send(decryptedData);
    } catch (error) {
        console.error('Decryption Error:', error);
        // Will throw an error if the Auth Tag verification fails (e.g., file was tampered with)
        res.status(500).json({ error: 'File decryption failed or file is corrupted' });
    }
};

module.exports = {
    uploadMiddleware: upload.single('document'),
    uploadEncryptedFile,
    downloadDecryptedFile
};