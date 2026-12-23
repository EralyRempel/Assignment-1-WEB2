module.exports = (req, res, next) => {
  const { name, email, title, bio } = req.body || {};
  const fields = [name, email, title, bio];

  const allValid = fields.every(
    (v) => typeof v === "string" && v.trim().length > 0
  );

  if (!allValid) {
    return res.status(400).json({
      error: "Fields name, email, title, and bio are required"
    });
  }
  next();
};
