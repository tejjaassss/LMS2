import jwt from 'jsonwebtoken';

export default function auth(req, res, next) {
  // Check for token in header or query params (for document viewing)
  const authHeader = req.headers.authorization;
  const queryToken = req.query.token;

  let token;
  if (authHeader) {
    const parts = authHeader.split(' ');
    if (parts.length !== 2) return res.status(401).json({ error: 'Invalid authorization header' });
    token = parts[1];
  } else if (queryToken) {
    token = queryToken;
  } else {
    return res.status(401).json({ error: 'Missing authorization' });
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET not set');
    const payload = jwt.verify(token, secret);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
