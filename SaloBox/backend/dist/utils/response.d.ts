import { Response } from 'express';
export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    error?: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export declare const successResponse: <T>(res: Response, data: T, message?: string, statusCode?: number) => Response;
export declare const errorResponse: (res: Response, message: string, statusCode?: number, error?: any) => Response;
export declare const paginatedResponse: <T>(res: Response, data: T[], page: number, limit: number, total: number, message?: string) => Response;
//# sourceMappingURL=response.d.ts.map