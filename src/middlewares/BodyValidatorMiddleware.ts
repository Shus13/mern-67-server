import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "./ErrorHandlingMiddleware";
import { type ZodType } from "zod";

export default function  BodyValidator(schema: ZodType) {
  return async(req: Request, _: Response, next: NextFunction) => {
    try {
      const data = req.body;
      if (!data) {
        throw new AppError("Data not set", 422);
      }
      const parsed = await schema.safeParseAsync(data);

      if (parsed.success) {
        req.body = parsed.data;
        next();
      } else {
        const result: Record<string, string> = {};
        parsed.error.issues.map((issue) => {
          const key = issue.path.length > 0 ? issue.path.map(String).join(".") : "body";
          if (!(key in result)) {
            result[key] = issue.message;
          }
        });
        throw new AppError("Validation Failed", 400, result);
      }
    } catch (exception) {
      next(exception);
    }
  };
}
