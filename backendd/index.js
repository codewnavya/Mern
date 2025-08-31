import express from "express"; //to use express, with type being module - comes w all faltu info
// const express = require("express"); //to use express, no type - no faltu info
import danceRoutes from "./routes/danceRoutes.js";
import { connectDb } from "./database/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

// console.log(process.env.MONGO_URI);

const app = express();
const port = process.env.port || 3000 //agar port value nhi hai, toh 3000 aa jayega waha

connectDb();

//middleware
app.use(express.json());
app.use(rateLimiter);

//simple custom middleware
// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} and req url is ${req.url}`);
//     next(); //for accessing the next middleware
// });

// app.use((request, response, next) => {
//     console.log("second middleware");
//     res.json({ message: "done done" }) //prints this and ends middlewares
// });

app.use("/api/dance", danceRoutes); //because "/api/dance" is common in all 
//app.use("/api/products, productRoutes")
//app.use("/api/prices, pricesRoutes")
//app.use("/api/posts, postsRoutes")
//this is so that its easier to use other features

app.listen(port, () => {
    console.log("server has started on port", port);
});

//to check for the status - status(200)
//200 for get - everything is successful
//201 for post - new note/post created
