
import User from '../models/user.model.js';
import getToken from '../config/token.js';

export const googleAuth = async (req, res) => {
    try {
        const { name, email } = req.body;
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({ name, email });
        }
        let token = await getToken(user._id);
        res.cookie('token', token, {
            httpOnly: true,
            secure:false,
            sameSite: 'strict',
            maxAge: 7*24*60*60*1000
        })

return res.status(200).json(user);


    } catch (error) {
return res.status(500).json({ message: `Server error ${error}` });
    }
}


export const logout = (req, res) => {
    try {
        res.clearCookie('token');
        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      return res.status(500).json({ message: `Log out error ${error}` });  
    }
}