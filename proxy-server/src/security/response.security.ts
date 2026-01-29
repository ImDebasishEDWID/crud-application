import type { Request, Response } from "express";
import EnvData from "../data/env.data";
import CryptoJS from "crypto-js";
import { ResponseStatus } from "../utils/enum.utils";


export default class ResponseSecurity {
    public static sendResp(proxyResponse: any, request: Request, response: Response): void {
        const _write = response.write;
        let final = "";

        response.write = function (data: any): boolean {
            final += data.toString();
            return true;
        };
        proxyResponse.on("end", function () {
            try {
                let payload;
                try {
                    payload = JSON.parse(final);
                } catch (error) {
                    console.log("Error parsing JSON", error);
                    payload = {
                        status: ResponseStatus.ERROR,
                        message: final,
                    };
                }
                const resp = payload;
                response.status(proxyResponse.statusCode).json(resp);
                response.end();
            } catch (error) {
                console.log("Error in responseEncryption", error);
                const finalResponse = {
                    status: ResponseStatus.ERROR,
                    message: "Internal Server Error",
                };
                _write.call(response, JSON.stringify(finalResponse), "utf-8");
            }
        });
        return;
    }

    
}


