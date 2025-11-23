import { context } from '../config/context';

declare global {
    namespace Express {
        interface Request {
            context: typeof context;
        }
    }
}
