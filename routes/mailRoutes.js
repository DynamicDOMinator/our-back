import express from 'express';
import { sendEmail } from '../controllers/mailController.js';
import { body } from 'express-validator';
import multer from 'multer';

const router = express.Router();

// Configure multer for file uploads with 2MB limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow common file types
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|zip|rar/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed types: JPEG, PNG, GIF, PDF, DOC, DOCX, TXT, ZIP, RAR'));
    }
  }
});

router.post(
  '/',
  upload.single('attachment'), // Handle single file upload (optional)
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('contact')
      .exists().withMessage('Contact information is required')
      .custom(value => {
        // Check if it's a valid email or phone number
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const isPhone = /^[\d\+\-\(\)\s]{7,20}$/.test(value);
        
        if (!isEmail && !isPhone) {
          throw new Error('Contact must be a valid email or phone number');
        }
        return true;
      }),
    // Message is now optional
    body('interestedIn')
      .isArray({ min: 1 })
      .withMessage('At least one interest must be selected'),
  ],
  sendEmail
);

export default router;
    