import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.js";
import jwt from "jsonwebtoken";


const isProd = process.env.NODE_ENV === "production";
const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

const createToken = (admin) => {
    return jwt.sign(
        { sub: admin._id.toString() },
        process.env.ADMIN_JWT_SECRET,
        { expiresIn: "7d" }
    );
};



const sendAuthCookie = (res, admin) => {
    res.cookie("adminToken", createToken(admin), cookieOptions);
};



const publicAdmin = (admin) => ({
    id: admin._id,
    name: admin.name,
    email: admin.email,
    phoneNo: admin.phoneNo,
    role: admin.role,
});

// Admin Signup
export const signup = async (req, res) => {
    const {name, email, phoneNo, password} = req.validatedBody;

    try {
        const existingAdmin = await Admin.findOne({
            $or: [{email}, {phoneNo}]
        });

        if(existingAdmin){
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists",
            })
        }

        const passwordHash =await bcrypt.hash(password, 12)

        const admin = await Admin.create({
            name,
            email,
            phoneNo,
            password: passwordHash,
        })

        return res.status(201).json({
            success: true,
            message: "Account created successfully. You can now log in.",
            data: {admin: publicAdmin(admin)},
        });

    } catch (error) {
        console.error("Signup error: ", error);

        return res.status(500).json({
            success: false,
            message: "Unabel to create account!"
        })
    }
};

// Admin Login
export const login = async (req, res) => {
    const { email, password } = req.validatedBody;

    try {
        const admin = await Admin.findOne({ email }).select("+password");

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            admin.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        sendAuthCookie(res, admin);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: { admin: publicAdmin(admin) },
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to log in",
        });
    }
};

// Logout
export const logout = async (req, res) => {
    res.clearCookie("adminToken", {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        path: "/",
    });
    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
}


// Current Admin
export const getAdmin = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: {admin: publicAdmin(req.admin)}
    })
}