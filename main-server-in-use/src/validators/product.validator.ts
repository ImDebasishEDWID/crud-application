import Joi from "joi";

export default class ProductValidator{
    public static instance: ProductValidator = new ProductValidator();
    private constructor() {}
    public addProductSchema = Joi.object({
        name: Joi.string().min(3).max(50).required().messages({
            "string.unique":"Product name must be unique",
            "string.min":"Product name must be at least 3 characters long",
            "string.max":"Product name must be at most 50 characters long",
            "any.required":"Product name is required",
        }),
        price: Joi.number().positive().required().messages({
            "number.positive":"Price must be a positive number",
            "any.required":"Price is required",
        }),
        description: Joi.string().max(500).optional().messages({
            "string.max":"Description must be at most 500 characters long",
        }),
    });
}