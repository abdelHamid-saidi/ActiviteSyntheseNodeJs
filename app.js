import express from "express";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import router from "../app/routes/index.js";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerDocument from "./swagger.json";

const app = express();
app.use(cors({
    origin: "http://localhost:8080",
}));

const databaseUrl = new URL(process.env.DATABASE_URL);
const adapter = new PrismaMariaDb({
    host: databaseUrl.hostname,
    port: Number(databaseUrl.port || 3306),
    user: databaseUrl.username,
    password: decodeURIComponent(databaseUrl.password),
    database: databaseUrl.pathname.replace("/", ""),
});

export const prisma = new PrismaClient({ adapter });

prisma.$connect()
    .then(() => console.log("Database connected..."))
    .catch((err) => console.log(err));

app.use(express.json());
app.use("/api", router);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default app;
