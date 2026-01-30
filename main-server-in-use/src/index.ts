import express from "express";
import dotenv from "dotenv";
dotenv.config();
import type { ResponseType } from "./types/response.type";
import type {Request,Response,NextFunction} from "express";
import { HttpStatusCode, ResponseStatus } from "./utils/enum.utils";
import EnvData from "./data/env.data";
import MongoDB from "./db/db";

import ProductRoute from "./routes/product.routes";


MongoDB.instance.connect().catch((error)=>{
    console.error("Failed to connect to MongoDB: ",error);
    process.exit(1);
})

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next: NextFunction) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept,app-id,Authorization,platform,app-version,hash,x-access-token,app-type");
    res.header("Access-Control-Expose-Headers", "x-access-token,Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
    next();
});

//Default Route
app.get("/",(req:Request,res:Response)=>{
    const response: ResponseType = {
        status: ResponseStatus.SUCCESS, 
        message: "Welcome to the Product Management API"
    };
    return res.status(HttpStatusCode.OK).json(response);
});

//Routes
app.use("/api/v1/product",ProductRoute.instance.router);

app.use(async (req: Request, res: Response) => {
    console.log(`Received request: ${req.method} ${req.originalUrl}`);

    const response: ResponseType = {
        status: ResponseStatus.ERROR,
        message: "Unauthorized access",
    };
    return res.status(HttpStatusCode.UNAUTHORIZED).json(response);
});

const port = EnvData.PORT || 6004;

app.listen(port,()=>{
    console.log(`server is running on host: http://localhost:${port}`);
})