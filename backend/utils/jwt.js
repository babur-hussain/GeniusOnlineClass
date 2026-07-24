import jwt from 'jsonwebtoken';

export const generateToken = (id, role, type = 'access') => {
  const secret = type === 'access' ? process.env.JWT_ACCESS_SECRET : process.env.JWT_REFRESH_SECRET;
  const expiresIn = type === 'access' ? process.env.JWT_ACCESS_EXPIRE : process.env.JWT_REFRESH_EXPIRE;
  
  return jwt.sign({ id, role }, secret, { expiresIn });
};

export const verifyToken = (token, type = 'access') => {
  const secret = type === 'access' ? process.env.JWT_ACCESS_SECRET : process.env.JWT_REFRESH_SECRET;
  return jwt.verify(token, secret);
};
