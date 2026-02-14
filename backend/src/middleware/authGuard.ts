import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { errorCodes } from '../core/errors/errorCodes';
import { errorResponse } from '../utils/apiResponse';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
      };
    }
  }
}

export const authGuard = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const { statusCode, body } = errorResponse('Unauthorized', 401, errorCodes.UNAUTHORIZED);
    res.status(statusCode).json(body);
    return;
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as { userId: string; email: string };
    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };
    next();
  } catch (error) {
    const { statusCode, body } = errorResponse('Invalid token', 401, errorCodes.UNAUTHORIZED);
    res.status(statusCode).json(body);
  }
};
