import { AppDataSource } from './database';
import { User } from '../entities/User';

export const context = {
    repos: {
        user: AppDataSource.getRepository(User),
    },
};
