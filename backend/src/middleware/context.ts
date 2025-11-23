import type { Request, Response, NextFunction } from 'express';
import { context } from '../config/context';

export const contextMiddleware = (req: Request, res: Response, next: NextFunction) => {
    req.context = context;
    next();
};
