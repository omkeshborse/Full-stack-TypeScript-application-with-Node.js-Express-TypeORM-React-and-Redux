import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err);

    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    const response: { success: boolean, message: string, stack?: string } = {
        success: false,
        message: err.message || "An unexpected error occurred."
    };

    if (process.env.NODE_ENV === 'development') {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
};