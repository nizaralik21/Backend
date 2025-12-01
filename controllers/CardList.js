import CardList from "../models/CardList.js";

export const create = async (req, res) => {
  try {
    const { title, heading } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    if (!heading) {
      return res.status(400).json({ message: "Heading is required" });
    }

    const newProductExist = await CardList.findOne({ title });
    if (newProductExist) {
      return res.status(400).json({ message: "Product Already Added" });
    }

    const newProduct = new CardList(req.body);
    const saveProduct = await newProduct.save();
    return res.status(200).json(saveProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getCardList = async (req, res) => {
  try {
    const getProduct = await CardList.find();
    res.status(200).json(getProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
