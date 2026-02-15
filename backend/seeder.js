import model from "./products/schema.js";

const products = [
  {  name: "Laptop", category: "Electronics", price: 800 },
  {  name: "T-Shirt", category: "Clothing", price: 20 },
  {  name: "Headphones", category: "Electronics", price: 100 },
  {  name: "Novel", category: "Books", price: 15 },
  {  name: "Jacket", category: "Clothing", price: 60 }
];


export default async function seeder(){
    try{
        await model.insertMany(products);
        console.log("Products Seeded");
    }catch(error){
        console.log(error);
    }
}
