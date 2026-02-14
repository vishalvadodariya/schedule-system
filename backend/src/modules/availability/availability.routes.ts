import { Router } from 'express';
import { createAvailability, getUserAvailabilities } from './availability.controller';
import { validateRequest } from '../../middleware/validateRequest';
import Joi from 'joi';

import { authGuard } from '../../middleware/authGuard';

const router = Router();

const availabilitySchema = Joi.object({
  date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
  startTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
  endTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
});

router.use(authGuard);

router.post('/', validateRequest(availabilitySchema), createAvailability);
router.get('/', getUserAvailabilities);

export default router;
