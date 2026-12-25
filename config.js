module.exports = {
  jwtSecret: process.env.JWT_SECRET || "dev-secret",
  jwtExpiresIn: "1h",
  port: process.env.PORT || 3000
};
