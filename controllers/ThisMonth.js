import ThisMonth from "../models/ThisMonth.js";
export const create = async (req, res) =>{
    try {
        const newProduct = new ThisMonth(req.body);
        const { title } = newProduct;
        const newProductexist = await ThisMonth.findOne({
            title
        });
        if (newProductexist){
            res.status(400).json({message: "Product Already Exist"})
        }

        const saveProduct = newProduct.save();
        res.status(200).json(saveProduct)
    } catch (error) {
        res.status(500).json(error.message)
    }
};

export const getThisMonth = async (req,res) =>{
    try {
        const getProduct = await ThisMonth.find();
        res.status(200).json(getProduct)
    } catch (error) {
        res.status(500).json(error.message)
    }
} 