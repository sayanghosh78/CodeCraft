import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";

export const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.adminToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please log in to continue",
            });
        }

        const decode = jwt.verify(
            token,
            process.env.ADMIN_JWT_SECRET
        );

        const admin = await Admin.findById(decode.sub);

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired session",
            });
        }

        req.admin = admin;
        next();

        

    } catch (error) {
        console.error("Admin Auth Error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired session",
        });
    }
};