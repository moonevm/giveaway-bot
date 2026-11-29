import {pgTable, unique} from "drizzle-orm/pg-core";
import {generateId} from "../../utils/id.ts";
import {Giveaway} from "./giveaway.ts";

export const GiveawayRequirement = pgTable("giveaway_requirement", (e) => ({
    id: e.text().primaryKey().$defaultFn(() => generateId({prefix: "GR"})),
    giveawayId: e.text().notNull().references(() => Giveaway.id, {onDelete: "cascade"}),
    roleId: e.text().notNull(),
}), (table) => [unique().on(table.giveawayId, table.roleId)])
