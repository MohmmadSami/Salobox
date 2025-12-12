declare class RedisClient {
    private client;
    private isConnected;
    constructor();
    connect(): Promise<void>;
    get(key: string): Promise<string | null>;
    set(key: string, value: string, ttl?: number): Promise<void>;
    del(key: string): Promise<void>;
    exists(key: string): Promise<boolean>;
    close(): Promise<void>;
}
export declare const redis: RedisClient;
export {};
//# sourceMappingURL=redis.d.ts.map