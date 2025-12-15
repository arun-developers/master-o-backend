require("dotenv").config();
module.exports = {
    development: {
        client: "mysql2",
        connection: {
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: process.env.DB_PORT,
        },
        pool: {
            min: 1,
            max: 20,
            idleTimeoutMillis: 30000,
            acquireTimeoutMillis: 10000,
        },
        migrations: {
            directory: "./database/migrations",
        },
        seeds: {
            directory: "./database/seeds/dev",
        },
    }
};
