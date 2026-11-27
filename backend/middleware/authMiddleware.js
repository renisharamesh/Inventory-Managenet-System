const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            res.status(401);
            throw new Error("Not authorized. Please login.");
        }

        if (!authorization.startsWith("Bearer ")) {
            res.status(401);
            throw new Error("Invalid authorization format");
        }

        const token = authorization.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id).select(
            "-password"
        );

        if (!user) {
            res.status(401);
            throw new Error("User no longer exists");
        }

        if (!user.isActive) {
            res.status(401);
            throw new Error("Your account has been deactivated");
        }

        req.user = user;

        next();
    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {
            res.status(401);
            error.message = "Invalid or expired token";
        }

        next(error);
    }
};

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401);
            return next(
                new Error("Authentication required")
            );
        }

        if (!allowedRoles.includes(req.user.role)) {
            res.status(403);

            return next(
                new Error(
                    "You do not have permission to perform this action"
                )
            );
        }

        next();
    };
};

module.exports = {
    protect,
    authorizeRoles
};