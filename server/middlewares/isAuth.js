import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ message: 'User does not have a valid token' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(500).json({ message: `isAuth error: ${error.message}` });
    }
};

export default isAuth;
