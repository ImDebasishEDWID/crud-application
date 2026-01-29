import {Request,Response} from "express";
import Product from "../db/product.ts";
import {HttpStatusCode,ResponseStatus} from "../utils/enum.utils.ts";

export default class ProductController{
    public static instance: ProductController = new ProductController();
    private constructor(){}

    public async getProductList(req: Request, res: Response) {
        try {
            const products = await Product.find();
            if(!products){
                const responseData = {
                    status: ResponseStatus.ERROR,
                    message: "Product fetching failed!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }

            const responseData = {
                status: ResponseStatus.SUCCESS,
                message: "Category list fetched successfully",
                data: products
            };
            return res.status(HttpStatusCode.OK).json(responseData);
            
        } catch (error) {
             const responseData = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async addProduct(req: Request, res: Response){
        try {

            const {name,price,description,quantity} = req.body;
            const isExist = await Product.findOne({name});
            if(isExist){
                const responseData = {
                    status: ResponseStatus.ERROR,
                    message: "Product is already exist!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }

            console.log(`${name}-${price}-${description}-${quantity}`);
            const product = await Product.create({name,price,description,quantity});
            console.log("listening...");
            if(!product){
                const responseData = {
                    status: ResponseStatus.ERROR,
                    message: "Product is not stored!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }
            
            const responseData = {
                status: ResponseStatus.SUCCESS,
                message: "Product added successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async deleteProduct(req: Request, res: Response){
        try {
            const {id} = req.params;
            await Product.findByIdAndDelete(id);

            const responseData = {
                status: ResponseStatus.SUCCESS,
                message: "Product id deleted!",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData = {
                status: ResponseStatus.ERROR,
                message: "Failed to delete!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async updateProduct(req: Request, res: Response){
        try {

            const {id} = req.params;
            const product = await Product.findByIdAndUpdate(id,req.body);
            console.log("listening...");
            if(!product){
                const responseData = {
                    status: ResponseStatus.ERROR,
                    message: "Product is updated successfully!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }
            
            const responseData = {
                status: ResponseStatus.SUCCESS,
                message: "Product updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
