const allowRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.headers['x-user-role']

    if (!userRole) {
      return res.status(401).json({
        message: "User role missing in headers",
      })
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: "Forbidden: Access denied",
      })
    }

    next()
  }
}

module.exports = allowRoles