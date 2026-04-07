import User from "../models/user.model.js";

export const getCurrentUser = async (req, res) => {
    console.log('GET /api/user/current-user hit');
    try {
        const userId = req.userId;
        console.log('User ID from token:', userId);
        const user = await User.findById(userId);
        if (!user) {
            console.log('User not found for ID:', userId);
            return res.status(404).json({ message: "User not found" });
        }
        console.log('User found:', user);
        return res.status(200).json(user);
    } catch (error) {
        console.log('Error in getCurrentUser:', error.message);
        return res.status(500).json({ message: `Failed to get current user: ${error.message}` });
    }
};