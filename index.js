
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDB } from "./Utils/mongodb.js";
import URLRoute from "./Routes/urls.js";

import dns from "node:dns/promises";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", URLRoute);

const PORT = process.env.PORT || 5050;

async function startServer() {
    try {
        await ConnectMongoDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
