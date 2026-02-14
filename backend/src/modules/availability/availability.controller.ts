import { Request, Response, NextFunction } from 'express';
import * as availabilityService from './availability.service';
import { CreateAvailabilityRequest } from './availability.types';
import { successResponse } from '../../utils/apiResponse';

export const createAvailability = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const result = await availabilityService.createAvailability(userId, req.body as CreateAvailabilityRequest);
    const { statusCode, body } = successResponse(result, 201);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const getUserAvailabilities = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const result = await availabilityService.getUserAvailabilities(userId);
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};
