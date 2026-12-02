import { Router } from "express";
import UserController from "../controller/UserController";
import Auth from "../middlewares/AuthMiddleware";

const userRouter = Router()

userRouter.get("/", Auth(), UserController.getAllUsers)
userRouter.get("/:userId", Auth(), UserController.getUserDetail)

export default userRouter