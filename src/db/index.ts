import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const connection = await mysql.createConnection(
  process.env.DATABASE_URL || "mysql://root@localhost:3306/todo_db"
);

export const db = drizzle(connection);
