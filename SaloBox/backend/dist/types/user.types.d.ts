export interface User {
    id: string;
    email: string;
    username: string;
    fullName: string;
    passwordHash: string;
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface UserCreateInput {
    email: string;
    username: string;
    fullName: string;
    password: string;
}
export interface UserLoginInput {
    email: string;
    password: string;
}
export interface AuthResponse {
    user: Omit<User, 'passwordHash'>;
    token: string;
}
//# sourceMappingURL=user.types.d.ts.map