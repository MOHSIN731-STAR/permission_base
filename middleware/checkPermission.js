function checkPermission(requiredPermission) {
  return (req, res, next) => {
    const user = req.user; 
    if (user.role === "admin") {
 
      return next();
    }

    if (!user.permissions.includes(requiredPermission)) {
      return res.status(403).json({ message: "do not have permission" });
    }

    next();
  };
};
module.exports = checkPermission;