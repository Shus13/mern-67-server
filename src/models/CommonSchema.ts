import mongoose from "mongoose";
import { GeneralStatus } from "../lib/common/Global";

export const AddressSchema = new mongoose.Schema({
    type: String,
    province: String,
    district: String,
    localDevCom: String,
    ward: Number,
    tole: String,
    houseNo: String,
    address: String,
    lat: Number,
    long: Number
}, {
    _id: false
});

export const ImageSchema = new mongoose.Schema({
    mimetype: String,
    location: String,
    filename: String,
    size: Number,
    url: String
}, {
    _id: false
});

export const StatusSchema = {
    type: String,
    enum: GeneralStatus,
    default: GeneralStatus.INACTIVE
}