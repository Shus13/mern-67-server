import express, {type NextFunction, type Application, type Request, type Response } from "express"
import router from "./router/router";
import { AppError, ErrorHandlingMiddleware } from "./middlewares/ErrorHandlingMiddleware";
import "./lib/config/MongoConfig";
import cookieParser from "cookie-parser";

const app: Application = express()

// body parser
app.use(cookieParser())
// json parser
app.use(express.json({
    limit: "2mb"
}))

// urlencoded parser
app.use(express.urlencoded({
    limit: "2mb"
}))

// routing
app.use('/api', router)

app.use((_: Request, __: Response, next: NextFunction) => {
    next(new AppError("Route not found", 404))
})

app.use(ErrorHandlingMiddleware)

export default app;