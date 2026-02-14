import { Request, Response, NextFunction } from 'express';
import * as linkService from './link.service';
import { CreateLinkRequest } from './link.types';
import { successResponse, errorResponse } from '../../utils/apiResponse';

export const createLink = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const result = await linkService.createLink(userId, req.body as CreateLinkRequest);
    const { statusCode, body } = successResponse(result, 201);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const getUserLinks = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const result = await linkService.getUserLinks(userId);
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const getLinkBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;
    const result = await linkService.getLinkBySlug(slug);
    if (!result) {
      const { statusCode, body } = errorResponse('Link not found', 404);
      res.status(statusCode).json(body);
      return;
    }
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};

export const getAvailableSlots = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;
    const { date } = req.query as { date?: string };
    const result = await linkService.getAvailableSlots(slug, date);
    const { statusCode, body } = successResponse(result);
    res.status(statusCode).json(body);
  } catch (error) {
    next(error);
  }
};
