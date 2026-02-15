import Repo from "./repo.js";

export default class Controller{
    constructor(){
        this.repo = new Repo();
    }

    async get(req,res,next){
        try{
            const {q,category,minPrice,maxPrice} = req.query;
            const result = await this.repo.get(q,category,minPrice,maxPrice);
            return res.status(200).json(result);
        }catch(error){
            console.log(error);
            next(error)
        }
    }
}