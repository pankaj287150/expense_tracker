
const express = require("express");
const { v4: uuidv4 } = require("uuid");
const db = require("../db");

const router = express.Router();

router.post("/", (req, res) => {
  const { amount, category, description, date } = req.body;

  if (!amount || amount <= 0)
    return res.status(400).json({ error: "Invalid amount" });

  if (!category || !date)
    return res.status(400).json({ error: "Missing fields" });

  const id = uuidv4();
  const created_at = new Date().toISOString();
  const amountInPaise = Math.round(amount * 100);

  db.run(
    `INSERT INTO expenses (id, amount, category, description, date, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, amountInPaise, category, description || "", date, created_at],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({ id });
    }
  );
});

router.get("/", (req, res) => {
  db.all("SELECT * FROM expenses ORDER BY date DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const formatted = rows.map((r) => ({
      ...r,
      amount: r.amount / 100
    }));

    res.json(formatted);
  });
});

module.exports = router;
