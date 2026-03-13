const express = require("express");
const session = require("express-session");
const app = express();
const flash = require("connect-flash");
const path = require("path")
// const user = require("./router/user.js");
// const post = require("./router/post.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionoption = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true
}
app.use(session(sessionoption));
app.use(flash());

app.use((req, res, next) => {
    res.locals.successmsg = req.flash("success");
    res.locals.errormsg =  req.flash("error");
    next();
})
app.get("/register", (req, res) => {
    let { name = "Anonymous" } = req.query;
    req.session.name = name;
    if (name === "Anonymous") {
        req.flash("error", "user not register ");
    } else {
        req.flash( "success", "user register successfully!" );
    }
    res.redirect("/hello");
})

app.get("/hello", (req, res) => {
    res.render("page.ejs", { name: req.session.name });
})

// app.get("/reqcount", (req, res) => {
//     if (req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`you sent ${req.session.count} times`);
// });

// app.get("/test", (req, res) => {
//     res.send("successful session");
// });

app.listen(3000, () => {
    console.log("server is listening on port 3000");
});