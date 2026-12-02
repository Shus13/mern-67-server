import { ImageType } from "../common/Global";
import { AppConfig } from "../config/AppConfig";

export const fileMapper = (file: Express.Multer.File, dir: string = "/"): ImageType => {
  return {
    mimetype: file?.mimetype,
    location: file?.path,
    filename: file?.filename,
    size: file?.size,
    url: `${AppConfig.assetsUrl}/${dir}/${file?.filename}`,
  } as ImageType
};
