import UserModel from "../models/UserModel.js";
import bcrypt from "bcrypt";

export const Login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid User Name or Password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid User Name or Password" });
        }

        return res.status(200).json({
            message: "Login Successfully",
            name: user.name,
            usertype: user.usertype,
            email: user.email
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};