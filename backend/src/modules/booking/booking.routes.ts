import { Router } from 'express';
import { createBooking, getUserBookings } from './booking.controller';
import { validateRequest } from '../../middleware/validateRequest';
import { authGuard } from '../../middleware/authGuard';
import Joi from 'joi';

const router = Router();

const bookingSchema = Joi.object({
  linkId: Joi.string().uuid().required(),
  date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
  startTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
  endTime: Joi.string().pattern(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
  name: Joi.string().min(1).required(),
  email: Joi.string().email().required(),
});

router.post('/', validateRequest(bookingSchema), createBooking);
router.get('/', authGuard, getUserBookings);

export default router;
