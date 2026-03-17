const errorHandler = (err, req, res, next) => {
    // If the status code is 200 (default), set it to 500
    const statusCode = res.statusCode ? res.statusCode : 500;

    res.status(statusCode);

    // Provide detailed error response
    res.json({
        message: err.message,
        // Include stack trace only in development
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { errorHandler };
