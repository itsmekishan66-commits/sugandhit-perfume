import express from 'express';
import { uploadProfileImage } from './uploads.controller.js';
import authUser from '../../middleware/auth.middleware.js';
import { uploadAvatarImage } from '../../middleware/upload.middleware.js';

const uploadsRouter = express.Router();

uploadsRouter.post('/avatar', authUser, uploadAvatarImage.single('image'), uploadProfileImage);

export default uploadsRouter;
