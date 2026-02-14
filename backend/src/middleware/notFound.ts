import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/apiResponse';

export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const { statusCode, body } = errorResponse('Route not found', 404);
  res.status(statusCode).json(body);
};
