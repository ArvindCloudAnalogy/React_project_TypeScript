import { useState } from "react";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import ProductList from "./components/ProductList";
import { products } from "./data";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category
      ? product.category === category
      : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Search & Filter App
        </h1>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <div className="space-y-4">
            <SearchBar search={search} setSearch={setSearch} />
            <Filter category={category} setCategory={setCategory} />
          </div>

          <ProductList products={filteredProducts} />
        </div>
      </div>
    </div>
  );
}

export default App;