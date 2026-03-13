const express = require("express");
const { app } = require("../server");
const router = express.Router();

//user
router.get("/", (req, res) => {
    res.send("GET for user");
});

router.get("/:id", (req, res) => {
    res.send("GET for user id");
});

router.post("/", (req, res) => {
    res.send("post for user");
});

router.delete("/:id", (req, res) => {
    res.send("Delete for user");
});

module.exports = router;
