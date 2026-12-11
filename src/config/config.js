
const requiredEnv = ["MONGO_URI", "PORT","NODE_ENV"];

for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

const config = Object.freeze({
    NODE_ENV: process.env.NODE_ENV,
    PORT: Number(process.env.PORT),
    MONGO_URI: process.env.MONGO_URI,
});

export default config;
