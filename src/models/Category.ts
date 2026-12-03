import mongoose from "mongoose";
import { ImageSchema, StatusSchema } from "./CommonSchema";

const CategorySchema = new mongoose.Schema({
    categoryName: {
        type: String,
        require: true,
    },
    slug: {
        type: String,
        require: true,
    },
    description: {
        type: String,
        require: true,
    },
    image: ImageSchema,
    status: StatusSchema
    
}, {
    timestamps: true,
    autoCreate: true,
    autoIndex: true
})

const CategoryModel = mongoose.model("Category", CategorySchema)
export default CategoryModel