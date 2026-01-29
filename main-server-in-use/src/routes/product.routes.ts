import express from "express";
import ProductController from "../controllers/product.controller.ts";


export default class ProductRoute{
    public static instance: ProductRoute = new ProductRoute();
    public router: express.Router = express.Router();
    private constructor(){
        this.initializeRoutes();
    }
    private initializeRoutes(){
        this.router.get("/list",ProductController.instance.getProductList.bind(ProductController.instance));
        this.router.post("/add",ProductController.instance.addProduct.bind(ProductController.instance));
        this.router.delete("/:id",ProductController.instance.deleteProduct.bind(ProductController.instance));
        this.router.put("/:id",ProductController.instance.updateProduct.bind(ProductController.instance));
    }
}