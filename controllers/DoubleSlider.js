import DoubleSliderList from "../models/DoubleSlider.js";

export const create = async (req, res) =>{
    try {
        const newProduct = new DoubleSliderList (req.body);
        const {title} = newProduct;
        const newProductExist = await DoubleSliderList.findOne({
            title,
        });
        if(newProductExist){
            res.status(400).json({message: "Product Already Exist"})
        }
        const saveProduct = await newProduct.save();
        res.status(200).json(saveProduct);
    } catch (error) {
        res.status(500).json (error.message)
    }
};
export const getDoubleSliderList = async (req,res)=>{
try {
    const getProduct = await DoubleSliderList.find();
    res.status(200).json(getProduct);
} catch (error) {
    res.status(500),json(error.message)
}
}
