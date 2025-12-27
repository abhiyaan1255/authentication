import { sql } from "drizzle-orm";
import {
  mysqlTable,
  int,
  varchar,
  timestamp,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("user", {
  id: int("id")
    .autoincrement()
    .primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),

  email: varchar("email", { length: 255 })
    .notNull()
    .unique(),

  number: varchar("number", { length: 20 })
    .notNull()
    .unique(),

  password: varchar("password", { length: 255 }).notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .onUpdateNow()
    .notNull(),
});


export const session=mysqlTable("sessions",{
  id :int("id").autoincrement().primaryKey(),
  userId:int("user_id").notNull()
     .references(() => users.id, { onDelete: "cascade" }),
  resfreshToken:varchar("refresh_token",{length:500}).notNull(),
  devicInfo:varchar("device_info",{length:210}).notNull(),
  ipAdress:varchar("ip_adress",{length:50}).notNull(),
   createdAt: timestamp("created_at").defaultNow().notNull(),
  expiredAt: timestamp("expired_at").notNull(),
})

