const express = require("express");
const { set, get } = require("../redis");

const router = express.Router();

router.get("/", async (req, res) => {
  if (!(await get("added_todos"))) {
    await set("added_todos", 0);
  }

  res.send({ added_todos: Number(await get("added_todos")) });
});

module.exports = router;
