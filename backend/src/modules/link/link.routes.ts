import { Router } from 'express';
import { createLink, getLinkBySlug, getAvailableSlots, getUserLinks } from './link.controller';
import { validateRequest } from '../../middleware/validateRequest';
import Joi from 'joi';

import { authGuard } from '../../middleware/authGuard';

const router = Router();

const createLinkSchema = Joi.object({
  availabilityIds: Joi.array().items(Joi.string().uuid()).min(1).required(),
});

// Protected routes
router.post('/', authGuard, validateRequest(createLinkSchema), createLink);
router.get('/', authGuard, getUserLinks);

// Public routes
router.get('/:slug', getLinkBySlug);
router.get('/:slug/slots', getAvailableSlots);

export default router;
