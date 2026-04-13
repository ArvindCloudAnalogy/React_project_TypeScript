const userModel = require('../module/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require("bcryptjs");

function getCookieOptions() {
    return {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 24 * 7,
    };
}



async function registerUser(req, res) {
    try {
        const { username, email, password, role = "user" } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "username, email and password are required",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "password must be at least 6 characters",
            });
        }

        if (!["user", "artist"].includes(role)) {
            return res.status(400).json({
                message: "role must be either user or artist",
            });
        }

        const isUserExists = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        });

        if (isUserExists) {
            return res.status(409).json({
                message: "User already exists"
            });
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            username,
            email,
            password: hashPassword,
            role

        });

        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
            process.env.JWT_SECRET,
            { expiresIn: "7d" });

        res.cookie("token", token, getCookieOptions());

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }

        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to register user",
        });
    }
}

async function loginUser(req, res) {
    try {
        const { username, email, password } = req.body;

        if ((!username && !email) || !password) {
            return res.status(400).json({
                message: "email or username and password are required",
            });
        }

        const user = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        });
        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });

        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid credentials"
            });

        }

        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
            process.env.JWT_SECRET,
            { expiresIn: "7d" });

        res.cookie("token", token, getCookieOptions());


        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }

        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to login",
        });
    }




}

async function logout(req, res) {

    res.clearCookie("token", getCookieOptions());
    res.status(200).json({
        message: "User logout successful"
    });

}

async function getCurrentUser(req, res) {
    try {
        const user = await userModel.findById(req.user.id).select("_id username email role");
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch current user",
        });
    }
}

module.exports = { registerUser, loginUser, logout, getCurrentUser };