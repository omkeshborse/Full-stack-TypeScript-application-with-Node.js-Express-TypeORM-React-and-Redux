import { Request, Response, NextFunction } from 'express';
import * as userService from '../services/userService';
import { CreateUserDto, UpdateUserDto } from '../types';

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await userService.getAllUsers(req.context.repos.user);
        res.json({ success: true, data: users });
    } catch (error) {
        next(error);
    }
};

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await userService.getUserById(req.context.repos.user, req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const newUser = await userService.createUser(req.context.repos.user, req.body as CreateUserDto);
        res.status(201).json({ success: true, data: newUser });
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const updatedUser = await userService.updateUser(req.context.repos.user, req.params.id, req.body as UpdateUserDto);
        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, data: updatedUser });
    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await userService.deleteUser(req.context.repos.user, req.params.id);
        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        next(error);
    }
};
