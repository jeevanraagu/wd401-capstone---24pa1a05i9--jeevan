const express = require("express");
const router = express.Router();

function checkAuth(req, res, next) {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    next();
}

router.get("/dashboard", checkAuth, (req, res) => {
    res.render("dashboard");
});

router.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
});

module.exports = router;
