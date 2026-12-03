import { type NextFunction, type Request, type Response } from "express";
import CategoryService from "../services/CategoryService";
import { FilterType } from "../lib/common/Global";
import CategoryModel from "../models/Category";

export default class CategoryController {

  createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const CategorySvc = new CategoryService();

        const category = await CategorySvc.storeCategory(CategorySvc.mapToCategoryData(req));

        res.json({
            result: category,
            message: "Category created successfully",
        });
    } catch (exception) {
      next(exception)
    }
  }
  
  getAllCategories = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let filter: FilterType = {};

        if (req.query.search) {
            filter = {
                $or: [
                    {categoryName: new RegExp(req.query.search as string, "i")},
                    {slug: new RegExp(req.query.search as string, "i")},
                    {description: new RegExp(req.query.search as string, "i")}
                ]
            };
        }

        if (req.query.status) {
            filter = {
                ...filter,
                status: req.query.status as string
            };
        }

        const page: number = Number(req.query.page || 1);
        const limit: number = Number(req.query.limit || 10);
        const skip: number = (page - 1) * limit;

        const [data, count] = await CategoryModel.findAndCount(filter,{
          __v: 0
        }, {
                limit: limit,
                skip: skip,
                sort: [{ createdAt: "desc" }, { _id: "desc" }]
            }
        );
        res.json({
            result: data,
            message: "Category List",
            pagination: {
              page: page,limit: limit,total: count,hasPages: Math.ceil(count / limit)
            }
        });

    } catch (exception) {
        next(exception);
    }
}




  // publicAPI(_: Request, res: Response) {
  //   res.json({
  //     result: null,
  //     message: "This is for Home Category",
  //   });
  // }

  // slugDetails(req: Request, res: Response) {
  //   res.json({
  //     result: req.params,
  //     message: "This is for Home Category Details",
  //   });
  // }

  // createCategory(_: Request, res: Response) {
  //   res.json({
  //     result: null,
  //     message: "Category is added successfully",
  //   });
  // }

  // getCategories(_: Request, res: Response) {
  //   res.json({
  //     result: null,
  //     message: "Categories fetched successfully",
  //   });
  // }

  // getSingleCategory(req: Request, res: Response) {
  //   res.json({
  //     result: req.params,
  //     message: "Single category fetched successfully",
  //   });
  // }

  // editCategory(req: Request, res: Response) {
  //   res.json({
  //     result: req.params,
  //     message: "Category edited successfully",
  //   });
  // }

  // deleteCategory(req: Request, res: Response) {
  //   res.json({
  //     result: req.params,
  //     message: "Category deleted successfully",
  //   });
  // }
}
