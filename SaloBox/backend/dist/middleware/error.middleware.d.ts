import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/errors';
export declare const errorHandler: (err: Error | ApiError, req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
export declare const notFoundHandler: (req: Request, res: Response) => Response<any, Record<string, any>>;
//# sourceMappingURL=error.middleware.d.ts.map