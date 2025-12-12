import { PoolClient } from 'pg';
declare class Database {
    private pool;
    constructor();
    query(text: string, params?: any[]): Promise<import("pg").QueryResult<any>>;
    getClient(): Promise<PoolClient>;
    close(): Promise<void>;
}
export declare const db: Database;
export {};
//# sourceMappingURL=db.d.ts.map