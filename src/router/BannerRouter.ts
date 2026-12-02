import { Router } from "express"
import BannerController from "../controller/BannerController"

const BannerRouter:Router = Router()
const BannerCtrl = new BannerController()

BannerRouter.get('/getForHome', BannerCtrl.publicGetAPI)
BannerRouter.post('/', BannerCtrl.createBanner)
BannerRouter.get('/', BannerCtrl.getAllBanner)
BannerRouter.get('/:bannerId', BannerCtrl.getSingleBanner)
BannerRouter.put('/:bannerId', BannerCtrl.editBanner)
BannerRouter.delete('/:bannerId', BannerCtrl.deleteBanner)

export default BannerRouter