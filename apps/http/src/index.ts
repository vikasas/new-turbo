import express from "express";
import { prismaClient } from "@repo/db/client";

const app = express();
app.use(express.json());

app.post("/signup", async (req , res) => {
    const { username , password } = req.body;
    try{
    const user = await prismaClient.user.create({
        data: {
            name: username,
            password: password
        }
    })
    res.status(200).json({
        message: "User created successfully",
        user: user
    })
}catch(err){
    res.status(500).json({
        message: "Error creating user",
        error: err
    })
}
})

app.listen(3002);