import model from "./schema.js";

export default class Repo {
  async get(q, category, minPrice, maxPrice) {
    try {
      const filter = {};
      const valid = q?.trim();
      if (valid) {
        filter.name = { $regex: valid, $options: "i" };
      }
      if (category) {
        filter.category = category;
      }
      if (minPrice || maxPrice) {

        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
      }
      const result = await model.find(filter).select("name price category");

      // Using Off-set pagination of large dataset : 
      //page = 1
      //const result = await model.find(filter).select().skip((page-1) * 5).limit(5)
      return result;
    } catch (error) {
      console.log(error);
      next(error);
    }
  }
}
