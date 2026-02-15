import { useState} from "react";
import { toast } from "react-toastify";


export default function App() {
  const [filteredProducts,setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading,setLoading] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(minPrice && maxPrice && Number(minPrice) > Number(maxPrice)){
      alert("Min Price cannot be greater then Max Price..!!");
      return;
    }

    const filters = {};

    if(search){
      filters.q = search;
    }
    if(category){
      filters.category = category;
    }
    if(minPrice){
      filters.minPrice = Number(minPrice);
    }
    if(maxPrice){
      filters.maxPrice = Number(maxPrice);
    }


    try {
      const query = new URLSearchParams(filters).toString();

      const response = await fetch(`http://localhost:3000/api/search?${query}`);

      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      toast.error("Internal server error");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Product Search</h2>

      <form
        style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
        onSubmit={handleSubmit}
      >
        <input
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          min={0}
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price"
          min={0}
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <button>submit</button>
      </form>

      <table width="100%" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length ? (
            filteredProducts.map((p,index) => (
              <tr key={index}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>${p.price}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" align="center">
                {loading?"Click on Submit to get the products":"No results found"}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
