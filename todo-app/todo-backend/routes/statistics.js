const express = require("express");
const { set, get } = require("../redis");

const initializeRedis = async () => {
  await set("added_todos", 0, { NX: true });
};

initializeRedis();

const router = express.Router();

router.get("/", async (req, res) => {
  res.send({ added_todos: Number(await get("added_todos")) });
});

module.exports = router;
