const bcrypt = require("bcrypt");
const { createUser, findUserByEmail, findUserById } =
    require("../models/user");
const jwt = require("jsonwebtoken");
async function register(req, res) {

    try {

        const { email, password } = req.body;
        if (!email || !password) {

        return res.status(400).json({
        message: "Email and password are required"
        });

        }
        if (!email.includes("@")) {

    return res.status(400).json({
        message: "Invalid email format"
    });

    }
        if (password.length < 8) {

    return res.status(400).json({
        message: "Password must be at least 8 characters long"
    });

}
        const existingUser =
            await findUserByEmail(email);

        if (existingUser) {

            return res.status(409).json({
                message: "Email already registered"
            });

        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
    await createUser(email, hashedPassword);

const token = jwt.sign(
    {
        userId: user.id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1h"
    }
);

res.status(201).json({
    message: "User created successfully",
    token,
    user
});

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });

    }
}
async function login(req, res) {

    try {

        const { email, password } = req.body;
        if (!email || !password) {

    return res.status(400).json({
        message: "Email and password are required"
        });

        }
        if (!email.includes("@")) {

    return res.status(400).json({
        message: "Invalid email format"
    });

    }
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch =
            await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
    {
        userId: user.id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1h"
    }
);

res.json({
    message: "Login successful",
    token
});

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });

    }
}
async function profile(req, res) {

    try {

        const user =
            await findUserById(req.user.userId);

        res.json({
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });

    }

}

module.exports = {
    register,
    login,
    profile
};