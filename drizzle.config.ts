import {defineConfig} from "drizzle-kit";
import {requireEnv} from "./src/core/env.ts";

export default defineConfig({
    dialect: "postgresql",
    dbCredentials: {
        url: requireEnv("DATABASE_URL")
    },
    schema: "./src/db/schema/*.ts",
    out: "./src/db/migrations"
})