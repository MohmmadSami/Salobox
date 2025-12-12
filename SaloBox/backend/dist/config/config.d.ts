interface Config {
    nodeEnv: string;
    port: number;
    appName: string;
    appUrl: string;
    database: {
        url: string;
        host: string;
        port: number;
        name: string;
        user: string;
        password: string;
        ssl: boolean;
        poolMin: number;
        poolMax: number;
    };
    redis: {
        url: string;
        host: string;
        port: number;
        password: string;
        db: number;
        ttl: number;
    };
    jwt: {
        secret: string;
        expiresIn: string;
        refreshSecret: string;
        refreshExpiresIn: string;
    };
    tmdb: {
        apiKey: string;
        baseUrl: string;
        imageBaseUrl: string;
    };
    gemini: {
        apiKey: string;
        model: string;
        maxTokens: number;
        temperature: number;
    };
    aiProvider: string;
    rateLimit: {
        windowMs: number;
        maxRequests: number;
    };
    corsOrigin: string[];
    upload: {
        maxFileSize: number;
        path: string;
    };
    log: {
        level: string;
        file: string;
    };
}
export declare const config: Config;
export {};
//# sourceMappingURL=config.d.ts.map