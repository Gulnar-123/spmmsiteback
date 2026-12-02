const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =====================================================
// REGISTER USER
// =====================================================

const register = async (req, res) => {
    try {
        // Get data from request body
        const { name, email, password, role } = req.body;

        // -----------------------------------------------
        // 1. Validate input
        // -----------------------------------------------

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        // -----------------------------------------------
        // 2. Check password length
        // -----------------------------------------------

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters"
            });
        }

        // -----------------------------------------------
        // 3. Check whether user already exists
        // -----------------------------------------------

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User with this email already exists"
            });
        }

        // -----------------------------------------------
        // 4. Hash password
        // -----------------------------------------------

        const hashedPassword = await bcrypt.hash(password, 10);

        // -----------------------------------------------
        // 5. Create user
        // -----------------------------------------------

        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,

            // For a real application, don't blindly trust a
            // role supplied by a public registration form.
            role: role || "user"
        });

        // -----------------------------------------------
        // 6. Send response
        // -----------------------------------------------

        res.status(201).json({
            success: true,
            message: "Registration successful",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        console.error("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during registration"
        });
    }
};


// =====================================================
// LOGIN USER
// =====================================================

const login = async (req, res) => {
    try {

        // Get email and password
        const { email, password } = req.body;

        // -----------------------------------------------
        // 1. Validate input
        // -----------------------------------------------

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // -----------------------------------------------
        // 2. Find user
        // -----------------------------------------------

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        // Don't reveal whether email specifically exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // -----------------------------------------------
        // 3. Compare password
        // -----------------------------------------------

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // -----------------------------------------------
        // 4. Create JWT token
        // -----------------------------------------------

        const token = jwt.sign(
            {
                userId: user._id.toString(),
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        // -----------------------------------------------
        // 5. Send response
        // -----------------------------------------------

        res.status(200).json({
            success: true,
            message: "Login successful",

            token: token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        console.error("Login Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during login"
        });
    }
};

//====================================================
// Getting all users
//====================================================
const allusers = async (req, res) => {
    try {
        const users = await User.find({})
            .select("-password")
            .sort({ createdAt: -1 });
        if (!users) {
            return res.status(404).json({
                success: false,
                message: "No User found"

            });
        }
        return res.status(200).json({
            success: true,
            data: users

        });
    }
    catch (error) {
        console.error("Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during fetch"
        });
    }
}

//====================================================
// Getting all users
//====================================================
const searchuser = async (req, res) => {
    try {
        var users = await User.find({ email: req.body.email })
        if (!users) {
            return res.status(404).json({
                success: false,
                message: "No User found"

            });
        }
        return res.status(200).json({
            success: true,
            data: users

        });
    }
    catch (error) {
        console.error("Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error during fetch"
        });
    }
}
// =====================================================
// EXPORT CONTROLLERS
// =====================================================

module.exports = {
    register,
    login,
    allusers,
    searchuser
};