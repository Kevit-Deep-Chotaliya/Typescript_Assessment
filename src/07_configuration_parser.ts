
declare const process: {
    env: Record<string, string | undefined>;
};

type Environment = "development" | "production" | "test";

interface AppConfig {
    port: number;
    nodeEnv: Environment;
    databaseUrl: string;
    debug: boolean;
}

function loadConfiguration(env: Record<string, string | undefined>): AppConfig {

    const port = Number(env.PORT ?? 3000);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("Invalid PORT. Must be between 1 and 65535.");
    }

    const nodeEnv = env.NODE_ENV ?? "development";

    const allowedEnvironments = [
        "development",
        "production",
        "test"
    ];

    if (!allowedEnvironments.includes(nodeEnv)) {
        throw new Error("Invalid NODE_ENV");
    }

    const databaseUrl = env.DATABASE_URL;

    if (!databaseUrl || databaseUrl.trim() === "") {
        throw new Error("DATABASE_URL is required");
    }

    const debugValue = env.DEBUG ?? "false";

    if (debugValue !== "true" && debugValue !== "false") {
        throw new Error("DEBUG must be true or false");
    }

    const debug = debugValue === "true";

    return {
        port,
        nodeEnv: nodeEnv as Environment,
        databaseUrl,
        debug
    };
}

try {
    const config = loadConfiguration(process.env);
    console.log(config);
} catch (error) {
    console.error("Environment Configuration Error:", error);
}

//Testing

try {
    const config = loadConfiguration({
        PORT: "5000",
        NODE_ENV: "development",
        DATABASE_URL: "mongodb://localhost:27017/mydb",
        DEBUG: "true"
    });

    console.log("Configuration loaded successfully:");
    console.log(config);

} catch (error) {
    console.error("Configuration Error:", error);
}
