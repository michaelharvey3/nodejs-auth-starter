const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();
router.post("/refresh", (req, res) => {
  const { token } = req.body;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const newToken = jwt.sign({ id: payload.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token: newToken });
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
});
module.exports = router;
