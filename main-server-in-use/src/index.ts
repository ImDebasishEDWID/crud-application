import express from "express";
import dotenv from "dotenv";
dotenv.config();
import type {Request,Response,NextFunction} from "express";
import EnvData from "./data/env.data";
import MongoDB from "./db/db.ts";

import ProductRoute from "./routes/product.routes.ts";

MongoDB.instance.connect().catch((error)=>{
    console.error("Failed to connect to MongoDB: ",error);
    process.exit(1);
})

const app = express();


app.use(express.json());

app.use("/api/v1/product",ProductRoute.instance.router);

const port = EnvData.PORT || 6004;

app.listen(port,()=>{
    console.log(`server is running on host: http//:localhost:${port}`);
})