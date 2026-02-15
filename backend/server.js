import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import router from "./products/router.js";
import db from "./db.js";
import seeder from "./seeder.js";


const server = express();


server.use(express.json());
server.use(cors());
server.use("/api/search",router);

server.use((error,req,res,next)=>{
    return res.status(500).json("Internal server Error");
})

server.listen(3000,()=>{
    db();
    console.log("server is at 3000");
})