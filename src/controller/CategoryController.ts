import { type Request, type Response } from "express";

export default class CategoryController {
  publicAPI(_: Request, res: Response) {
    res.json({
      result: null,
      message: "This is for Home Category",
    });
  }

  slugDetails(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "This is for Home Category Details",
    });
  }

  createCategory(_: Request, res: Response) {
    res.json({
      result: null,
      message: "Category is added successfully",
    });
  }

  getCategories(_: Request, res: Response) {
    res.json({
      result: null,
      message: "Categories fetched successfully",
    });
  }

  getSingleCategory(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Single category fetched successfully",
    });
  }

  editCategory(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Category edited successfully",
    });
  }

  deleteCategory(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Category deleted successfully",
    });
  }
}
