const express = require("express");
const router = express.Router();

const User = require("../models/User");


// Бүртгүүлэх
router.post("/", async (req, res) => {

    try {

        const user = new User({

            name: req.body.name,
            phone: req.body.phone

        });


        const savedUser = await user.save();

        res.status(201).json(savedUser);


    } catch(error) {

        res.status(400).json({
            message:error.message
        });

    }

});


// Бүх хэрэглэгч
router.get("/", async(req,res)=>{

    const users = await User.find();

    res.json(users);

});


module.exports = router;