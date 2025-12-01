import UserModel from "../models/UserModel.js"
import bcrypt from "bcrypt"
export const create = async (req, res) =>{
    try {
        const newUser = new UserModel(req.body);
        const { email, password } = newUser;
        const newUserexist = await UserModel.findOne({
            email
        });
        if (newUserexist){
          return  res.status(400).json({message: "User Already Exist"})
        }
        const plainpassward = password;
        const hashpassward = await bcrypt.hash(plainpassward, 10);
        newUser.password = hashpassward;
        const saveUser = await newUser.save();
        res.status(200).json(saveUser)
    } catch (error) {
        res.status(500).json(error)
    }
};

export const getAllUser = async (req, res) => {
    try {
        const getuser = await UserModel.find();
        return res.status(200).json({ message: "Users fetched successfully", users: getuser });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};