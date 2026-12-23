const express = require("express");
const router = express.Router();
router.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });
  res.status(201).json({ id: 1, email });
});
module.exports = router;
