import multer from "multer";
import fs from "fs";
import crypto from "crypto"
import { AppError } from "./ErrorHandlingMiddleware";

export default function uploader(config: {dir?: string} = {dir: "/"}){

    const allowedExts = ["jpg", "jpeg", "png", "gif", "svg", "webp", "bmp", "avif", "json", "txt", "csv", "doc", "pdf"]

    const myStorage = multer.diskStorage({
        destination(_, __, callback){
            const uploadDir = "./public/uploads"+config.dir
            if(!fs.existsSync(uploadDir)){
                fs.mkdirSync(uploadDir, {recursive: true})
            }
            callback(null, uploadDir)
        },

        filename(_, file, callback){
            const ext = file.originalname.split(".").pop()
            const uniqueFileName = Date.now()+"-"+crypto.randomBytes(10).toString("hex") +"."+ext;
            callback(null, uniqueFileName)
        }
    })

    return multer({
        storage: myStorage,
        fileFilter(_, file, callback){
            const ext: string = file.originalname.split(".").pop() as string
            if(allowedExts.includes(ext?.toLowerCase())){
                callback(null, true)
            }else{
                callback(new AppError("File format not supported", 400, {[file.fieldname]: `${file.fieldname} contains supported file format`}))
            }
        },
        limits: {
            fileSize: 3 * 1024 *1024
        }
    })
}