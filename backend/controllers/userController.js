const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Get all users
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
};

// Create user
const createUser = async (req, res, next) => {
    try {
        const {
            name,
            email,
            password,
            role
        } = req.body;

        if (
            !name ||
            !email ||
            !password ||
            !role
        ) {
            res.status(400);

            throw new Error(
                "Name, email, password and role are required"
            );
        }

        if (!["Admin", "Staff"].includes(role)) {
            res.status(400);

            throw new Error(
                "Role must be Admin or Staff"
            );
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            res.status(400);

            throw new Error(
                "User with this email already exists"
            );
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            message: "User created successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update user role
const updateUserRole = async (
    req,
    res,
    next
) => {
    try {
        const { role } = req.body;

        if (!["Admin", "Staff"].includes(role)) {
            res.status(400);

            throw new Error(
                "Role must be Admin or Staff"
            );
        }

        const user = await User.findById(
            req.params.id
        );

        if (!user) {
            res.status(404);

            throw new Error("User not found");
        }

        // Prevent admin from changing their own role
        if (
            user._id.toString() ===
            req.user._id.toString()
        ) {
            res.status(400);

            throw new Error(
                "You cannot change your own role"
            );
        }

        user.role = role;

        await user.save();

        res.status(200).json({
            message: "User role updated successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });
    } catch (error) {
        next(error);
    }
};

// Activate / deactivate user
const toggleUserStatus = async (
    req,
    res,
    next
) => {
    try {
        const user = await User.findById(
            req.params.id
        );

        if (!user) {
            res.status(404);

            throw new Error("User not found");
        }

        if (
            user._id.toString() ===
            req.user._id.toString()
        ) {
            res.status(400);

            throw new Error(
                "You cannot deactivate your own account"
            );
        }

        user.isActive = !user.isActive;

        await user.save();

        res.status(200).json({
            message: user.isActive
                ? "User activated successfully"
                : "User deactivated successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });
    } catch (error) {
        next(error);
    }
};

// Delete user
const deleteUser = async (
    req,
    res,
    next
) => {
    try {
        const user = await User.findById(
            req.params.id
        );

        if (!user) {
            res.status(404);

            throw new Error("User not found");
        }

        if (
            user._id.toString() ===
            req.user._id.toString()
        ) {
            res.status(400);

            throw new Error(
                "You cannot delete your own account"
            );
        }

        await user.deleteOne();

        res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    createUser,
    updateUserRole,
    toggleUserStatus,
    deleteUser
};