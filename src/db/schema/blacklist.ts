import {pgTable, unique} from "drizzle-orm/pg-core";
import {generateId} from "../../utils/id.ts";

export const Blacklist = pgTable("blacklist", (e) => ({
    id: e.text().primaryKey().$defaultFn(() => generateId({prefix: "GB"})),
    guildId: e.text().notNull(),
    userId: e.text().notNull(),
    reason: e.text(),
    createdAt: e.timestamp().notNull().defaultNow(),
}), (table) => [unique().on(table.guildId, table.userId)])
