import { type NextFunction, type Request, type Response } from "express";
import CategoryService from "../services/CategoryService";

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
