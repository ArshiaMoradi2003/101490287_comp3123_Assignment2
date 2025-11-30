const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.signup = async (req, res) => {
    const { username, email, password } = req.body;

    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(400).json({ status:false, message: 'User already exists' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hash });

    return res.status(201).json({
        message: 'User created successfully.',
        user_id: String(user._id)
    });
};

exports.login = async (req, res) => {
    const { username, email, password } = req.body;

    const user = await User.findOne(
        username ? { username } : { email }
    );
    if (!user) {
        return res.status(400).json({ status:false, message:'Invalid Username and password' });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
        return res.status(400).json({ status:false, message:'Invalid Username and password' });
    }

    // optional JWT
    let jwt_token = null;
    if (process.env.JWT_SECRET) {
        jwt_token = jwt.sign({ id: String(user._id), username: user.username }, process.env.JWT_SECRET, { expiresIn:'1d' });
    }

    return res.status(200).json({
        message: 'Login.json successful.',
        token: jwt_token
    });
};
