import { Router } from "express"
import AuthController from "../controller/AuthController"
import BodyValidator from "../middlewares/BodyValidatorMiddleware"
import { LoginDataSchema, RegisterDataSchema } from "../request/AuthRequest"
import uploader from "../middlewares/UploaderMiddleware"
import Auth from "../middlewares/AuthMiddleware"
import { UserRole } from "../lib/common/Global"
import UserCtrl from "../controller/UserController"

const authRouter:Router = Router()
const AuthCtrl = new AuthController()

authRouter.post('/register',uploader({dir: "/users"}).single('image'), BodyValidator(RegisterDataSchema), AuthCtrl.register)

authRouter.post('/login', BodyValidator(LoginDataSchema), AuthCtrl.login)
authRouter.get('/me', Auth(), AuthCtrl.getMyProfile)
authRouter.get("/user-list", Auth([UserRole.ADMIN]), UserCtrl.getAllUsers)
authRouter.post('/logout', Auth(), AuthCtrl.logout)


export default authRouter