import type {Request,Response, NextFunction} from "express";
import EnvData from "../data/env.data";

import CryptoJS from "crypto-js";

export default class RequestSecurity{
    // public static receiveReq(req: Request, res: Response, next: NextFunction): Response || null =>{

    // }
    public static sendRes = (proxyReq: any, req: Request, res: Response): void => {
        if (req.method == "GET" || req.method == "DELETE") {
            req.body = {};
        }
        if (req.body && Object.keys(req.body).length > 0) {
            const postData = JSON.stringify(req.body);
            proxyReq.setHeader("Content-Length", Buffer.byteLength(postData));
            proxyReq.setHeader("Content-Type", "application/json");
            proxyReq.write(postData);
            proxyReq.end();
        } else {
            const postData = JSON.stringify({});
            proxyReq.setHeader("Content-Length", Buffer.byteLength(postData));
            proxyReq.setHeader("Content-Type", "application/json");
            proxyReq.write(postData);
            proxyReq.end();
        }
        return;
    };
}