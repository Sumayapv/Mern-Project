const jwt = require('jsonwebtoken');

const checkToken = (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      console.log('no header');
      return res.status(403).json({ message: 'you are not authorized' });
    }
    const token = req.headers.authorization.split(' ')[1];
    console.log('Middleware token:', token);
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    console.log('decoded', decoded);
    next();
  } catch (e) {
    console.log('token error', e.message);
    return res.status(403).json({ message: 'you are not auhtorized' });
  }
};

module.exports = checkToken;
