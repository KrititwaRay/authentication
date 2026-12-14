
const requiredEnv = ["MONGO_URI", "PORT","NODE_ENV", "JWT_SECRET"];

for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

const config = Object.freeze({
    NODE_ENV: process.env.NODE_ENV,
    PORT: Number(process.env.PORT),
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
});

export default config;
