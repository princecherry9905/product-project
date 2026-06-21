const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 8000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/Hitech")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

const productSchema = new mongoose.Schema({
    productName: String,
    category: String,
    company: String,
    price: Number,
    stock: Number
});

const Product = mongoose.model("Product", productSchema);

app.get("/", async (req, res) => {
   
    const products = await Product.find();
    res.render("index", { products });
});

app.post("/add", async (req, res) => {
    await Product.create(req.body);
    res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

app.get("/edit/:id", async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.render("edit.ejs", { product });
});

app.post("/update/:id", async (req, res) => {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server Running on Port ${port}`);
});