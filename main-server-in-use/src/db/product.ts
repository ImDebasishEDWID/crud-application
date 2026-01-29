import mongoose, {Schema, Model} from "mongoose";

const ProductSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    price: {
        type: Number,
        required: true,
    },
    description:{
        type: String
    },
    quantity: {
        type: Number,
        required: true,
    }
})

const Product = mongoose.model("Product",ProductSchema);
export default Product;