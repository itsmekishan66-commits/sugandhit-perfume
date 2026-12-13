import type { Request, Response } from 'express';
import { updateUserById } from '../users/users.service.js';
import { ok, fail } from '../../shared/utils/response.js';
import type { AuthRequest } from '../../middleware/auth.middleware.js';

export const uploadProfileImage = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthRequest).userId ?? Number(req.body.userId);
    const file = req.file;
    if (!file) {
      return fail(res, 'Please choose an image.');
    }
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/avatars/${file.filename}`;
    const user = await updateUserById(Number(userId), { image: imageUrl });
    ok(res, { user }, 'Profile photo updated');
  } catch (error) {
    console.log(error);
    fail(res, (error as Error).message);
  }
};
