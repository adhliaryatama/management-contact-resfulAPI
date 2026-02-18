import { prismaClient } from '../application/database.js';
import jwt from 'jsonwebtoken';

const authMiddleware = async (req, res, next) => {
  try {
    // Ambil token dari header Authorization
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ errors: 'Access denied: No token provided' });
    }

    let decoded;
    try {
      // Verifikasi token JWT
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      // Token expired atau malformed → 401
      return res.status(401).json({ errors: 'Invalid Token' });
    }

    // Cari user berdasarkan username dari payload JWT
    const user = await prismaClient.user.findUnique({
      where: { username: decoded.username },
    });

    if (!user) {
      return res.status(401).json({ errors: 'Unauthorized' });
    }

    // Simpan info user ke req untuk controller berikutnya
    req.user = user;
    next();
  } catch (err) {
    // Catch semua error lain → 500
    console.error('Auth middleware error:', err);
    return res.status(500).json({ errors: 'Internal Server Error' });
  }
};

export default authMiddleware;
