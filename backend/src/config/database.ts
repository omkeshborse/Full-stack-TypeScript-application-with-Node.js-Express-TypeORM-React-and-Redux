import { DataSource } from "typeorm";
import { User } from "../entities/User";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: false,
    entities: [User],
    subscribers: [],
    migrations: [],
})

export const initializeDatabase = async () => {
    try {
        await AppDataSource.initialize();
        console.log("Database connected successfully");
        return AppDataSource;
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
};
