const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];
        // console.log(`token`,token);
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.userData = decodedToken;
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Authentication failed" });
    }
}

module.exports = authMiddleware;