const express = require("express");
const router = express.Router();

//post
router.get("/", (req, res) => {
    res.send("GET for post");
});

router.get("/:id", (req, res) => {
    res.send("GET for post id");
});

router.post("/", (req, res) => {
    res.send("post for post");
});

router.delete("/:id", (req, res) => {
    res.send("Delete for post");
});

module.exports = router;