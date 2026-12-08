import express from 'express';
import { getProfile, updateProfile, uploadProfileCV, getProfileCV, deleteProfileCV } from '../controllers/profileController.js';
import { cvUpload } from '../middleware/upload.js';

const router = express.Router();

router.route('/cv')
  .get(getProfileCV)
  .put((req, res) => {
    cvUpload.single('cv')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ message: err.message });
      }
      uploadProfileCV(req, res);
    });
  })
  .delete(deleteProfileCV);

router.route('/')
  .get(getProfile)
  .put(updateProfile);

export default router;