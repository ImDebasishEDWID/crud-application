import {Request,Response} from "express";
import Product from "../db/product";
import {HttpStatusCode,ResponseStatus} from "../utils/enum.utils";
import ProductValidator from "../validators/product.validator";
import { ResponseType } from "../types/response.type";
import CommonValidator from '../validators/common.validator';

export default class ProductController{
    public static instance: ProductController = new ProductController();
    private constructor(){}

    public async getProductList(req: Request, res: Response) {
        try {
            const products = await Product.find();
            if(!products){
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Product fetching failed!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Product list fetched successfully",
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
        const {error} = ProductValidator.instance.addProductSchema.validate(req.body || {});
        if(error){
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        try {
            const {name,price,description,quantity} = req.body;
            const isExist = await Product.findOne({name});
            if(isExist){
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Product is already exist!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }

            console.log(`${name}-${price}-${description}-${quantity}`);
            const product = await Product.create({name,price,description,quantity});
            console.log("listening...");
            if(!product){
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Product is not stored!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }
            
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Product added successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to add product!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async deleteProduct(req: Request, res: Response){
        const {error} = CommonValidator.instance.idSchema.validate(req.params || "");
        if(error){
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        try {
            const {id} = req.params;
            await Product.findByIdAndDelete(id);

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Product id deleted!",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to delete!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async updateProduct(req: Request, res: Response){
        const {error: paramError} = CommonValidator.instance.idSchema.validate(req.params || "");
        if(paramError){
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: paramError.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const {error: bodyError} = ProductValidator.instance.updateProductSchema.validate(req.body || {});
        if(bodyError){
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: bodyError.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        try {
            const {id} = req.params;
            const product = await Product.findByIdAndUpdate(id,req.body);
            if(!product){
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Product does not exist!",
                };
                return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
            }
            
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Product updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update product!",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
