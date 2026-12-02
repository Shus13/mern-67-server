import { type Request, type Response, type NextFunction } from "express";

export class AppError extends Error {
  public readonly statusCode: number;
  public message: string;
  public detail?: Record<string, string> = {};

  constructor(message:string, code:number, detail= {}) {
    super(message);
    this.message = message;
    this.statusCode = code;
    this.detail = detail
  }
}

export const ErrorHandlingMiddleware = ( error: unknown, _: Request, res: Response, __: NextFunction, ) => {

  console.error("*****Exception Code*****")
  console.error(error)
  console.error("*****Exception Code*****")

    let code: number = 500;
    let detail = null;
    let msg: string = "Application Server Error"

    if(error instanceof AppError){
        code= error.statusCode;
        msg: error.message;
        detail: error.detail
    }

    res.status(code).json({
        error: detail,
        message: msg,
    });
};
