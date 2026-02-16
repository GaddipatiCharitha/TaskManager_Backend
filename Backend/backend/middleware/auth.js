const { verifyToken } = require('../utils/jwt');
const User = require('../models/User');
const { AppError, catchAsync } = require('../utils/errorHandler');

// Protect routes - verify JWT token
const protect = catchAsync(async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Check if token exists
  if (!token) {
    return next(new AppError('Not authorized to access this route', 401));
  }

  // Verify token
  const decoded = verifyToken(token);
  if (!decoded) {
    return next(new AppError('Token is invalid or expired', 401));
  }

  // Find user
  const user = await User.findById(decoded.id);
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  if (!user.isActive) {
    return next(new AppError('User account is inactive', 401));
  }

  // Attach user to request
  req.user = user;
  req.user.role = decoded.role;
  next();
});

// Authorize by role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(`User role ${req.user.role} is not authorized to access this route`, 403)
      );
    }
    next();
  };
};

module.exports = {
  protect,
  authorize,
};
