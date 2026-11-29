import {drizzle} from "drizzle-orm/node-postgres"
import {requireEnv} from "../core/env.ts";

export const db = drizzle(requireEnv("DATABASE_URL"))