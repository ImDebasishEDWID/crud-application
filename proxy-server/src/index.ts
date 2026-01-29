import express,{Request, Response, NextFunction} from "express";
import dotenv from "dotenv";
dotenv.config();
import bodyParser from "body-parser";

import {createProxyMiddleware} from "http-proxy-middleware";
import { HttpStatusCode, ResponseStatus } from "./utils/enum.utils";
import EnvData from "./data/env.data";
import RequestSecurity from "./security/request.security.ts";
import ResponseSecurity from "./security/response.security.ts";

const app = express();


app.use((req: Request, res: Response, next: NextFunction) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept,app-id,Authorization,platform,app-version,hash,x-access-token,app-type");
    res.header("Access-Control-Expose-Headers", "x-access-token,Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
    next();
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use((err: any, req: Request, res: Response, next: NextFunction): Response | null => {
    if (err) {
        const finalResponse: ResponseType = {
            status: ResponseStatus.ERROR,
            message: "Invalid JSON payload",
        };
        return res.status(HttpStatusCode.BAD_REQUEST).json(finalResponse);
    }
    next();
    return null;
});

const productServer = createProxyMiddleware<Request,Response>({
    target: `${EnvData.MAIN_SERVER}/api/v1/product`,
    secure: false,
    changeOrigin: true,

    on:{
            proxyReq: RequestSecurity.sendRes,
            proxyRes: ResponseSecurity.sendResp
        },
});

app.use("/api/v1/product",productServer);



const port = EnvData.PORT || 8000;
app.listen(port,()=>{
    console.log(`server is running on host: http://localhost:${port}`)
})