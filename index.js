exports.health = (req, res) => {
  res.status(200).json({ ok: true, now: new Date().toISOString() });
};
