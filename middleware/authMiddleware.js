import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  let token;

  // token header se nikaal
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, "secretkey");

    req.user = decoded; // id + role
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token failed" });
  }
};
export const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied, admin only" });
  }
  next();
};