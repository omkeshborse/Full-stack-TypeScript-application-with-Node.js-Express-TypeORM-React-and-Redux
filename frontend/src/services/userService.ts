import api from './api';
import type { User, CreateUserDto, ApiResponse } from '../types';

const userService = {
    getAll: async (): Promise<User[]> => {
        const response = await api.get<ApiResponse<User[]>>('/users');
        return response.data.data || [];
    },
    getById: async (id: string): Promise<User> => {
        const response = await api.get<ApiResponse<User>>(`/users/${id}`);
        return response.data.data!;
    },
    create: async (userData: CreateUserDto): Promise<User> => {
        const response = await api.post<ApiResponse<User>>('/users', userData);
        return response.data.data!;
    },
    update: async (id: string, userData: Partial<CreateUserDto>): Promise<User> => {
        const response = await api.put<ApiResponse<User>>(`/users/${id}`, userData);
        return response.data.data!;
    },
    delete: async (id: string): Promise<void> => {
        await api.delete(`/users/${id}`);
    },
};

export default userService;
