import { Request, Response, NextFunction } from 'express';

export interface CreateUserDto {
    name: string;
    email: string;
}

export interface UpdateUserDto {
    name?: string;
    email?: string;
}

export type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;
