const errorHandler = (err, req, res, next) => {
    console.error(`[Error]: ${err.stack}`);
    
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode; // default to 500 if not set beforehand
    
    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
        // Optional stack trace logic based on env
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = errorHandler;
