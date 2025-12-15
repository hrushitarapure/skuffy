const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Course API Working!");
});

module.exports = router;
