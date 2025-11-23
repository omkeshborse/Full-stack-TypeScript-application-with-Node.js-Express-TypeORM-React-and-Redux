import { Repository } from "typeorm";
import { User } from "../entities/User";
import { CreateUserDto, UpdateUserDto } from "../types";

export const getAllUsers = async (userRepository: Repository<User>): Promise<User[]> => {
    return await userRepository.find();
};

export const getUserById = async (userRepository: Repository<User>, id: string): Promise<User | null> => {
    return await userRepository.findOneBy({ id });
};

export const createUser = async (userRepository: Repository<User>, userData: CreateUserDto): Promise<User> => {
    const user = userRepository.create(userData);
    return await userRepository.save(user);
};

export const updateUser = async (userRepository: Repository<User>, id: string, userData: UpdateUserDto): Promise<User | null> => {
    await userRepository.update(id, userData);
    return await userRepository.findOneBy({ id });
};

export const deleteUser = async (userRepository: Repository<User>, id: string): Promise<void> => {
    await userRepository.delete(id);
};
