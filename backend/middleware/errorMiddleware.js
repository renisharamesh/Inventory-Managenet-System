const errorHandler = (err, req, res, next) => {
    console.error(err);

    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;

        return res.status(statusCode).json({
            message: "Invalid ID format"
        });
    }

    // Duplicate value
    if (err.code === 11000) {
        statusCode = 400;

        const field = Object.keys(err.keyValue)[0];

        return res.status(statusCode).json({
            message: `${field} already exists`
        });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;

        const errors = Object.values(err.errors).map(
            (error) => error.message
        );

        return res.status(statusCode).json({
            message: "Validation failed",
            errors
        });
    }

    res.status(statusCode).json({
        message: err.message || "Something went wrong"
    });
};

module.exports = errorHandler;