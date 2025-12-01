const jwt = require("jsonwebtoken");
const SECRET = "mysecretkey";

function auth(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
}

module.exports = { auth, SECRET };
