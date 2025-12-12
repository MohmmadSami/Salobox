export interface User {
    id: string;
    email: string;
    username: string;
    password?: string;
    fullName: string;
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface RegisterData {
    email: string;
    username: string;
    password: string;
    fullName: string;
}
export interface LoginData {
    email: string;
    password: string;
}
export interface TokenPayload {
    userId: string;
    email: string;
}
declare class AuthService {
    register(data: RegisterData): Promise<{
        user: User;
        token: string;
    }>;
    login(data: LoginData): Promise<{
        user: User;
        token: string;
    }>;
    getUserById(userId: string): Promise<User>;
    generateToken(payload: TokenPayload): string;
    verifyToken(token: string): TokenPayload;
    private mapUser;
}
export declare const authService: AuthService;
export {};
//# sourceMappingURL=auth.service.d.ts.map