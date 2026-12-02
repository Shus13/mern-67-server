import { type Request } from "express";
import { AddressType, GeneralStatus, ImageType, UserRole } from "../lib/common/Global";
import bcrypt from "bcryptjs";
import { fileMapper } from "../lib/utilities/helpers";
import UserModel from "../models/User";

export type IUserData = {
    _id?: string,
    name: string,
    email: string,
    password: string,
    role: UserRole,
    address?: AddressType
    image?: ImageType,
    status?: GeneralStatus,
    phone?: string | null
}

export interface IAuthService {
    mapToUserData(req: Request): IUserData
    storeUser(data: IUserData): Promise<IUserData>
    getSingleUserDetail(filter: Record<string, string>): Promise<IUserData>
}

export default class AuthService implements IAuthService {
    mapToUserData(req: Request): IUserData {
        const data: IUserData = req.body;
        data.name = req.body.fullName;
        data.password = bcrypt.hashSync(data.password, 12)
        if(req.file){
            data.image = fileMapper(req.file, 'users')
        }
        return data as IUserData
    }

    mapToUserDetail(user: any): IUserData {
        return {
            _id: user._id.toString(), 
            name: user.name, 
            email: user.email, 
            phone: user.phone, 
            role: user.role, 
            address: user.address, 
            image: user.image
        } as unknown as IUserData
    }

    async storeUser(data: IUserData): Promise<IUserData> {
        const user = new UserModel(data)
        await user.save()

        return this.mapToUserDetail(user);
    }

    async getSingleUserDetail(filter: Record<string, string>){
        return await UserModel.findOne(filter) as unknown as IUserData
    }
}