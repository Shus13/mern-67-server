import { IUserData } from "../services/AuthService";

declare global {
    namespace Express{
        interface Request{
            loggedInUser?: undefined | IUserData
        }
    }
}

export {}