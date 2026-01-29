import dotenv from "dotenv";
dotenv.config();

export default class EnvData{
    static readonly PORT = process.env.PORT;

    static readonly MAIN_SERVER = process.env.MAIN_SERVER;
}