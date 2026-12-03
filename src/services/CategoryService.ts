import { type Request } from "express";
import { GeneralStatus, ImageType } from "../lib/common/Global";
import { fileMapper } from "../lib/utilities/helpers";
import CategoryModel from "../models/Category";

export type ICategoryData = {
  _id?: string;
  categoryName: string;
  slug: string;
  description?: string;
  image?: ImageType;
  status?: GeneralStatus;
};

export interface ICategoryService {
  mapToCategoryData(req: Request): ICategoryData;
  storeCategory(data: ICategoryData): Promise<ICategoryData>;
}

export default class CategoryService implements ICategoryService {
  mapToCategoryData(req: Request): ICategoryData {
    const data: ICategoryData = req.body;

    if (req.file) {
      data.image = fileMapper(req.file, "categories");
    }

    return data as ICategoryData;
  }

  mapToCategoryDetail(category: any): ICategoryData {
    return {
      _id: category._id.toString(),
      categoryName: category.categoryName,
      slug: category.slug,
      description: category.description,
      image: category.image,
    } as unknown as ICategoryData;
  }

  async storeCategory(data: ICategoryData): Promise<ICategoryData> {
    const category = new CategoryModel(data);
    await category.save();

    return this.mapToCategoryDetail(category);
  }
}
