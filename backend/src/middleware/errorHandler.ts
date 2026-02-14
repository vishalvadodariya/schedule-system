import { Request, Response, NextFunction } from 'express';
import { AppError } from '../core/errors/AppError';
import { errorResponse } from '../utils/apiResponse';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error(err);

  if (err instanceof AppError) {
    const { statusCode, body } = errorResponse(err.message, err.statusCode, err.code);
    res.status(statusCode).json(body);
    return;
  }

  // Handle Joi validation errors
  if (err.isJoi) {
    const { statusCode, body } = errorResponse(err.details[0].message, 400);
    res.status(statusCode).json(body);
    return;
  }

  const { statusCode, body } = errorResponse('Internal server error', 500);
  res.status(statusCode).json(body);
};
