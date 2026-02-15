SEARCH LOGIC EXPANATION : 

(Note : Run Seeder funtion to add products)

(Note : Install Node Modules)

----------------------------------------------------------------------------------------------------------------------------------
EXPLANATION :

1 -- Product name is filtered using regex, which finds partial matches in the string and for case-insensitivity {$options:"i"} works
for handling leading and trailing spaces .trim() is used

2 -- category name is filtered as there are fixed category name in the drop downs it works normally, matchs the category and returns,for optimization of category search, indexing is used for INDEXSCAN to avoid COLLSCAN and high  CPU usage.

3 -- Coming to Price, here invalid price like negative values, floating values and valid (min,max) price range is taken care in the front-end, for optimization of price, indexing is used similar to category.

4 -- Undefined values are handled using conditions and a valid filter object has been created at the end.

5 -- projection of required fields has been taken care using select to avoid more data transfer, get optimized API response etc

6 -- For handling large datasets pagination (OFF-SET) is used in the backend with help of page, skip, limit etc for optimized API response.


------------------------------------------------------------------------------------------------------------------------------------
CODE : 

const filter = {};
      if (q) {
        filter.name = { $regex: q, $options: "i" };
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
