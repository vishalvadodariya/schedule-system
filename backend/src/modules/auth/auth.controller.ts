import { Request, Response, NextFunction } from 'express';
import * as authService from './auth.service';
import { RegisterRequest, LoginRequest } from './auth.types';
import { successResponse } from '../../utils/apiResponse';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await authService.register(req.body as RegisterRequest);
    const { statusCode, body } = successResponse(result, 201);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await authService.login(req.body as LoginRequest);
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};
