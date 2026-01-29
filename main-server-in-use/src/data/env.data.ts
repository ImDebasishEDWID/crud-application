import dotenv from "dotenv";
dotenv.config();

export default class EnvData {
    static readonly PORT = process.env.PORT;

    static readonly MONGO_URL = process.env.MONGO_URL;

}
