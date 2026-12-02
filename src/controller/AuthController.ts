import { type NextFunction, type Request, type Response } from "express";
import AuthService, { IAuthService } from "../services/AuthService";
import { AppError } from "../middlewares/ErrorHandlingMiddleware";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { jwtConfig } from "../lib/config/AppConfig";

export default class AuthController {
  
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const AuthSvc = new AuthService()

      // const data = AuthSvc.mapToUserData(req);
      // const user = await AuthSvc.storeUser(data)

      const user = await AuthSvc.storeUser(AuthSvc.mapToUserData(req))
      
      res.json({
        result: user,
        message: "Registered Successfully",
      });
    } catch (exception) {
      next(exception);
      console.log("Error");
    }
  };
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authSvc: IAuthService = new AuthService();
      const {email, password} = req.body
      const user = await authSvc.getSingleUserDetail({email: email})

      if(!user){
        throw new AppError("The username you used does not exist on our system. Register now?", 422)
      }

      if(!bcrypt.compareSync(password, user.password)){
        throw new AppError("Credentials does not match", 422)
      }

      const token = jwt.sign({sub: user._id, typ: "Bearer "}, jwtConfig.authSecret as string, {
        expiresIn: "3hr"
      })
      const refreshToken = jwt.sign({sub: user._id, typ: "Refresh "}, jwtConfig.refreshSecret as string, {
        expiresIn: "1d"
      })

      res.cookie("accessToken", `Bearer ${token}`, { maxAge: 3*60*60*1000, httpOnly: true, sameSite: "lax", })

      res.cookie("refreshToken", `Refresh ${refreshToken}`, { maxAge: 24*60*60*1000, httpOnly: true, })

       res.json({
        result: {
          authToken: token,
          refreshToken: refreshToken,
        }
      })

    } catch (exception) {
      next(exception);
    }
  };
  getMyProfile = (req: Request, res: Response, next: NextFunction) => {
    res.json({
      result: req.loggedInUser,
      message: "Your Profile.",
    })
  };
  
  logout = (_: Request, res: Response, next: NextFunction) => {
    try {
      res.json({
        result: null,
        message: "User logged out successfully",
      });
    } catch (exception) {
      next(exception);
    }
  };
}
