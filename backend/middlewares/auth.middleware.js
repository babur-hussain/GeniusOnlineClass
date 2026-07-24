import { verifyToken } from '../utils/jwt.js';
// import User from '../models/User.js'; // Placeholder

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = verifyToken(token, 'access');

      // Fetch user from DB (Placeholder)
      // req.user = await User.findById(decoded.id).select('-password');
      req.user = { id: decoded.id, role: decoded.role }; 

      if (!req.user) {
        return res.status(401).json({ success: false, message: 'User belonging to this token no longer exists.' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `User role ${req.user.role} is not authorized to access this route` 
      });
    }
    
    next();
  };
};
