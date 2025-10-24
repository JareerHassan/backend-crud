const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    // 1. Header se token nikalna
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Access denied, no token provided' });
    }

    const token = authHeader.split(' ')[1]; // "Bearer <token>"

    // 2. Token verify karna
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. User info request me attach kar dena
    req.user = decoded;

    // 4. Next middleware ya route handler ko bhejna
    next();

  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authMiddleware;
