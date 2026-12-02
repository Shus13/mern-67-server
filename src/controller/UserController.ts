import { type Request, type Response, type NextFunction } from "express";
import UserModel from "../models/User";
import { FilterType } from "../lib/common/Global";
import { AppError } from "../middlewares/ErrorHandlingMiddleware";

class UserController{
    async getAllUsers(req: Request, res: Response, next: NextFunction){
        try {

            let filter: FilterType = {}
            if(req.query.search){
                filter = {
                    $or: [
                        {name: new RegExp(req.query.search as string, "i")},
                        {email: new RegExp(req.query.search as string, "i")},
                        {phone: new RegExp(req.query.search as string, "i")},
                    ],  
                };
            }

            if(req.query.role){
                filter = {
                    ...filter,
                    role: req.query.role as string
                };
            }

            // filter = { ...filter, _id: {$ne: req?.loggedInUser?._id as string}}

            const page: number = Number(req.query.page || 1)
            const limit: number = Number(req.query.limit || 25)
            const skip: number = (page - 1) * limit
            
            const [data, count] = await UserModel.findAndCount(filter, {
                password: 0, 
                __v: 0
            }, {
                limit: limit,
                skip: skip,
                sort: [{createdAt: "desc"}, {_id: "desc"}]
            })
            res.json({
                result: data,
                message: "User List",
                pagination: {
                    page: page, limit: limit, total: count, hasPages: Math.ceil(count/limit)
                }
            })
        } catch (exception) {
            next(exception)
        }
    }

    async getUserDetail(req: Request, res: Response, next: NextFunction){
        try {
            const userDetail = await UserModel.findById(req.params.userId as string, {password: 0})
            if(!userDetail){
                throw new AppError("User not found", 404)
            }
            res.json({
                result: userDetail,
                message: "User Detail"
            })
        } catch (exception) {
            next(exception)
        }
    }
}

export default new UserController();