import { type Request, type Response } from "express";

export default class BannerController {
    publicGetAPI(_: Request, res:Response) {
    res.json({
        result: null,
        message: "This is for Home Banner"
    })
}
  createBanner(_: Request, res: Response){
    res.json({
      result: null,
      message: "Banner posted successdully",
    });
  };

  getAllBanner(_: Request, res: Response) {
    res.json({
      result: null,
      message: "All banner fetched successdully",
    });
  };

  getSingleBanner(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Single banner fetched succssfully",
    });
  };

  editBanner(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Banner edited succssfully",
    });
  };

  deleteBanner(req: Request, res: Response) {
    res.json({
      result: req.params,
      message: "Banner deleted succssfully",
    });
  };
}
