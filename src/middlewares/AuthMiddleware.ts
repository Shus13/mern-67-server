import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "./ErrorHandlingMiddleware";
import jwt from "jsonwebtoken"
import { jwtConfig } from "../lib/config/AppConfig";
import AuthService from "../services/AuthService";
import { UserRole } from "../lib/common/Global";

export default function Auth(role: Array<UserRole> = []) {
    return async(req: Request, _: Response, next: NextFunction) => {
        try {
            let token = req.cookies?.accessToken ?? req.headers['authorization'];
            if(!token){
                throw new AppError("Token not found", 401)
            }
            token = token.replace("Bearer ", "")
            const tokenData = jwt.verify(token, jwtConfig.authSecret as string) as {sub: string, typ: string}
            if(tokenData.typ !== "Bearer ") throw new AppError("Token type not matched", 403);

            const authSvc = new AuthService();
            const userDetail = authSvc.mapToUserDetail(await authSvc.getSingleUserDetail({_id: tokenData.sub}))
            if(!userDetail) throw new AppError("User does not exists anymore", 401);

            if(userDetail.role === UserRole.ADMIN || role.includes(userDetail.role) || role.length === 0){
                req.loggedInUser = userDetail;
                next()
            } else{
                throw new AppError("Permission denied", 403)
            }
            

        } catch (exception: unknown) {

            if(exception instanceof AppError){
                return next(exception)
            };
            const msg = (exception instanceof jwt.JsonWebTokenError || exception instanceof jwt.TokenExpiredError || exception instanceof Error) ? exception.message : "Unauthorized"

            next(new AppError(msg, 401))
        }
    }
}