import { Router } from "express"
import CategoryController from "../controller/CategoryController"


const CategoryRouter = Router()
const CategoryCtrl = new CategoryController()

// public
CategoryRouter.get('/getForHome', CategoryCtrl.publicAPI)
CategoryRouter.get('/:catSlug/details', CategoryCtrl.slugDetails)

// private
CategoryRouter.post('/', CategoryCtrl.createCategory)
CategoryRouter.get('/', CategoryCtrl.getCategories)
CategoryRouter.get('/:categoryId', CategoryCtrl.getSingleCategory)
CategoryRouter.put('/:categoryId', CategoryCtrl.editCategory)
CategoryRouter.delete('/:categoryId', CategoryCtrl.deleteCategory)

export default CategoryRouter