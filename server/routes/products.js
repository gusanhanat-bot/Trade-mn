const express = require("express");
const router = express.Router();

const Product = require("../models/Product");


// TEST route
router.get("/test", (req, res) => {
    res.send("Products route ажиллаж байна ✅");
});


// Бүх зар харах (GET)
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Шинэ зар нэмэх (POST)
router.post("/", async (req, res) => {
    try {

        const product = new Product({
            title: req.body.title,
            description: req.body.description,
            image: req.body.image,
            owner: req.body.owner,
            tradeWith: req.body.tradeWith
        });

        const savedProduct = await product.save();

        res.status(201).json(savedProduct);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }
});


// Нэг зар харах (GET ID)
router.get("/:id", async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Зар олдсонгүй"
            });
        }

        res.json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


// Зар устгах (DELETE)
router.delete("/:id", async (req, res) => {
    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Зар устлаа"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


module.exports = router;