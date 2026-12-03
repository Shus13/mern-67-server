import { Router } from "express"
import CategoryController from "../controller/CategoryController"
import uploader from "../middlewares/UploaderMiddleware"
import BodyValidator from "../middlewares/BodyValidatorMiddleware"
import { CreateCategorySchema } from "../request/CategoryRequest"
import Auth from "../middlewares/AuthMiddleware"
import { UserRole } from "../lib/common/Global"


const CategoryRouter = Router()
const CategoryCtrl = new CategoryController()

// public
// CategoryRouter.get('/getForHome', CategoryCtrl.publicAPI)
// CategoryRouter.get('/:catSlug/details', CategoryCtrl.slugDetails)

// private
CategoryRouter.post('/',Auth([UserRole.ADMIN]), uploader({dir: "/categories"}).single('image'),BodyValidator(CreateCategorySchema), CategoryCtrl.createCategory)
CategoryRouter.get('/',Auth([UserRole.ADMIN]), CategoryCtrl.getAllCategories)

// CategoryRouter.get('/:categoryId', CategoryCtrl.getSingleCategory)
// CategoryRouter.put('/:categoryId', CategoryCtrl.editCategory)
// CategoryRouter.delete('/:categoryId', CategoryCtrl.deleteCategory)

export default CategoryRouter