const userMiddleware = require('./userMiddleware');
const errorMiddleware = require('./errorMiddleware');
const authenticate = require('./authenticate');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directories exist
const createUploadDirs = () => {
    const dirs = ['uploads', 'uploads/profiles', 'uploads/gigs'];
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
};

// Create upload directories
createUploadDirs();

// Configure multer for profile image uploads
const profileStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/profiles/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

// Configure multer for gig image uploads
const gigStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/gigs/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});

// Common file filter for images
const imageFileFilter = (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    }
    cb(new Error('Only .png, .jpg and .jpeg format allowed!'));
};

// Create multer instances
const profileUpload = multer({
    storage: profileStorage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: imageFileFilter
});

const gigUpload = multer({
    storage: gigStorage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit for gig images
    },
    fileFilter: imageFileFilter
});

module.exports = {
    userMiddleware,
    errorMiddleware,
    authenticate,
    upload: profileUpload, // Keep backward compatibility
    profileUpload,
    gigUpload
};