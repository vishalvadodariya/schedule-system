import { Request, Response, NextFunction } from 'express';
import * as bookingService from './booking.service';
import { CreateBookingRequest } from './booking.types';
import { successResponse } from '../../utils/apiResponse';

export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await bookingService.createBooking(req.body as CreateBookingRequest);
    const { statusCode, body } = successResponse(result, 201);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const getUserBookings = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const result = await bookingService.getUserBookings(userId);
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};
