import mongoose from "mongoose";
import { AddressSchema, ImageSchema, StatusSchema } from "./CommonSchema";
import { UserRole } from "../lib/common/Global";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        min: 2,
        max: 50,
        require: true,
    },
    email: {
        type: String,
        max: 200,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    role: {
        type: String,
        enum: UserRole,
        default: UserRole.CUSTOMER
    },
    phone: {
        type: String
    },
    address: [AddressSchema],
    image: ImageSchema,
    status: StatusSchema,
}, {
    timestamps: true,
    autoCreate: true,
    autoIndex: true
})


const UserModel = mongoose.model("User", UserSchema)
export default UserModel