import Joi from "joi";

export default class CommonValidator {
    public static instance: CommonValidator = new CommonValidator();
    private constructor() {}

    public idSchema = Joi.object({
        id: Joi.string().trim().hex().length(24).required().messages({
            "string.base": `"id" should be a type of 'text'`,
            "string.hex": `"id" must be a valid hexadecimal string`,
            "string.length": `"id" must be {#limit} characters long`,
            "any.required": `"id" is a required field`,
        }),
    });
}
