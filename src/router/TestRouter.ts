import { Router } from "express";
import TestController from "../controller/TestController";


const TestRouter: Router = Router()
const TestCtrl = new TestController()

TestRouter.get('/', TestCtrl.healthCheck)


export default TestRouter