import { NextFunction, Request, Response } from "express";
export declare function asyncHandler<T = Record<string, unknown>>(controller: (req: Request<T>, res: Response, next: NextFunction) => Promise<void>): (req: Request<T>, res: Response, next: NextFunction) => void;
