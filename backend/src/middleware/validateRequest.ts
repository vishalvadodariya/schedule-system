import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body);

    if (error) {
      // Attach isJoi flag for the global error handler
      (error as any).isJoi = true;
      next(error);
      return;
    }

    next();
  };
};
