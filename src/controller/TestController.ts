import { type Request, type Response } from "express"

export default class TestController{
    healthCheck(_: Request, res: Response) {
	res.json({
		result: null,
		message: "Health Ok"
	})
}
}