import express from "express";
import Controller from "./controller.js";

const router = express.Router();

const instance = new Controller();

router.get("/",(req,res,next)=>{
    instance.get(req,res,next);
})

export default router;