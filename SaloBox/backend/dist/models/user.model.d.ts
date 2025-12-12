import { User, UserCreateInput } from '../types/user.types';
export declare class UserModel {
    static create(userData: UserCreateInput & {
        passwordHash: string;
    }): Promise<User>;
    static findByEmail(email: string): Promise<User | null>;
    static findById(id: string): Promise<User | null>;
    static findByUsername(username: string): Promise<User | null>;
    static updateAvatar(userId: string, avatarUrl: string): Promise<void>;
}
//# sourceMappingURL=user.model.d.ts.map