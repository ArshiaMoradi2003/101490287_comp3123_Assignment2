const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const h = req.headers.authorization || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : null;
    if (!token) return res.status(401).json({ status:false, message:'Missing token' });
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload; // { id, username }
        next();
    } catch {
        return res.status(401).json({ status:false, message:'Invalid token' });
    }
};
