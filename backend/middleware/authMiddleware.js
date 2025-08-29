const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  console.log("AuthHeader:", authHeader);

  if (!authHeader) {
    return res.status(401).json({
      status: "Not success",
      message: "Authorization header missing",
    });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      status: "Not success",
      message: "Token not available",
    });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRETE_KEY);
    console.log("Decoded:", decodedToken);
    req.userInfo = decodedToken;
    next();
  } catch (e) {
    return res.status(401).json({
      status: "Not success",
      message: e.message, // e.g. "jwt expired" or "invalid signature"
    });
  }
};

module.exports = authMiddleware;
