import dotenv from "dotenv";
dotenv.config();

export default class EnvData{
    static readonly PORT = process.env.PORT;
    static readonly MAIN_SERVER = process.env.MAIN_SERVER;
    static readonly ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;
    static readonly DECRYPTION_KEY = process.env.DECRYPTION_KEY
    static readonly SERVER_ENV = process.env.SERVER_ENV;
}