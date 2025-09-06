const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/user");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", async (req, res) => {
    res.render("index");
});

app.post("/create", async (req, res) => {
    const { name, email, info, image } = req.body;
    const createduser = await User.create({
        name,
        email,
        info,
        image
    });

    res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);
    res.render("update", { user: user });
});

app.post("/edit/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email, info, image } = req.body;

    await User.findByIdAndUpdate(
        id,
        { name, email, info, image },
        { new: true }
    );
    res.redirect("/read");
});

app.get("/read", async (req, res) => {
    const users = await User.find({});
    res.render("read", { users: users });
});

app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
);
