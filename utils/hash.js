const bcrypt = require("bcrypt");
async function hashPassword(pw) {
  return bcrypt.hash(pw, 10);
}
async function verifyPassword(pw, hash) {
  return bcrypt.compare(pw, hash);
}
module.exports = { hashPassword, verifyPassword };
