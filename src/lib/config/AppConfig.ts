import {config} from "dotenv"
config()

export const AppConfig = {
    assetsUrl: process.env.ASSETS_URL
}

export const dbConfig = {
    dbName: "api-67",
    mongoUrl: process.env.MONGODB_URL
}

export const jwtConfig = {
    authSecret: process.env.JWT_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET
}